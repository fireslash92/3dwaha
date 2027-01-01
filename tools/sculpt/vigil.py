# وحوش برج السهر (الفصل الخامس عشر): الساهر، والبومة الأرِقة، وفراشة النعاس
from kit import *
from regionals import lunge
ALL = {}
def mon(f): ALL[f.__name__] = f; return f
GOLD = lambda P, u, v, n: mixc('#6a3a10', '#ffe08a', sm(-.35, .9, n[:, 1] * .7 + n[:, 0] * .5))

@mon
def watcher():
    "the one who never sleeps: a tall keeper in a night-blue robe, his head a lighthouse lantern with one enormous eye held open by golden hooks, eyes embroidered on his sleeves, a lamp staff in his long hand"
    s = Sculpt(); s.zone('', tris=12000, h=1.1, size=1024, ao=.75); s.zone('trim', tris=8500, h=.75, size=512, ao=.5); s.zone('glow', tris=1400, h=.6, size=128, ao=0, light=.3); s.zone('eye', tris=900, h=.5, size=256, ao=0, light=.1)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 34, 0), 'root'); s.bone('chest', (0, 78, 0), 'body'); s.bone('head', (3, 112, 0), 'chest')
    def robe(P, u, v, n):
        C = mixc('#10163a', '#3f56a8', sm(-.5, .9, n[:, 1] * .7 + n[:, 0] * .5)); a = np.arctan2(P[:, 2], P[:, 0]); C = C * (.86 + .14 * np.sin(a * 13 + P[:, 1] * .03))[:, None]
        C = mixc(C, '#ffd27a', .95 * sm(1.5, .9, np.abs(P[:, 1] - 10)) ); C = mixc(C, '#ffd27a', .9 * sm(.8, .4, np.abs(P[:, 1] - 14.4)))
        st = (fbm(P * A(1, 1, 1), 2.2) > .74) & (P[:, 1] > 18); C = C.copy(); C[st] = rgb('#dfe8ff'); return C
    # the robe: a tall bell with a split front and deep folds
    s.add(cut(tube([(0, 3, 0), (-1, 20, 0), (-1, 46, 0), (0, 72, 0), (1, 92, 0), (2, 102, 0)], [33, 27, 20, 17.5, 15, 8], n=26), (0, 1.5, 0), (0, -1, 0)), robe, [('root', 0), ('body', .35), ('chest', .8), ('chest', 1)], k=2)
    for i in range(14): a = i / 14 * 2 * np.pi; c, q = np.cos(a), np.sin(a); s.add(cut(tube([(18 * c, 56, 18 * q), (25 * c, 28, 25 * q), (34 * c, 3, 34 * q)], [1.4, 3.2, 4.6], n=14), (0, 1.5, 0), (0, -1, 0)), robe, [('body', 0), ('root', 1)], k=3.4)
    # collar and shoulder mantle: overlapping night feathers
    for r, y, L, m in ((17, 92, 19, 13), (13, 98, 15, 11)):
        for i in range(m): a = (i + .5) / m * 2 * np.pi; c, q = np.cos(a), np.sin(a); s.add(tube([(r * .6 * c + 1, y + 3, r * .7 * q), (r * 1.1 * c + 1, y - L * .4, r * 1.25 * q), (r * 1.25 * c + 1, y - L, r * 1.5 * q)], [3.6, 4.2, .4], n=10, flat=((c, .5, q), .4)), lambda P, u, v, n: mixc(mixc('#1a2050', '#6a84d8', sm(.1, .8, u)), '#ffe0a0', sm(.84, .95, u)), 'chest', k=.8, zone='trim')
    s.add(ring((2, 102, 0), 9.6, 2.2), GOLD, 'chest', k=.6, zone='trim')
    # the lantern head
    H = A(4, 128, 0); s.add(ell(H, (17, 18, 17)), lambda P, u, v, n: mixc(mixc('#0c1030', '#2c3a86', sm(-.6, .8, n[:, 1])), '#c8a0ff', .25 * sm(.5, 1, n[:, 1])), 'head', k=1)
    eyeball(s, tuple(H + A(5.4, 0, 0)), 14.6, (1, 0, 0), iris='#ffb43a', pup=.24, iri=.66, white='#fff4de', rim='#7a2c10', glow=.45)
    for i in range(9):   # red veins of a hundred nights
        a = i / 9 * 2 * np.pi + .2; f = lambda R_, d: tuple(H + A(5.4 + np.sqrt(max(0, 15.0 ** 2 - R_ ** 2)), R_ * np.sin(a + d), R_ * np.cos(a + d))); s.add(tube([f(13.6, 0), f(12, .1), f(10.6, -.05)], [.42, .34, .12], n=8), '#d8405a', 'head', k=.1, zone='eye')
    s.add(ring(tuple(H + A(9.6, 0, 0)), 14.8, 2.5, (1, 0, 0)), GOLD, 'head', k=.6, zone='trim')
    for i in range(8):   # hooks that keep the lids apart
        a = i / 8 * 2 * np.pi + np.pi / 8; c, q = np.sin(a), np.cos(a); P0 = H + A(8, 21 * c, 21 * q); P1 = H + A(15, 17 * c, 17 * q); P2 = H + A(18.4, 11.6 * c, 11.6 * q); s.add(tube([P0, P1, P2], [1.8, 1.4, .3], n=10), GOLD, 'head', k=.3, zone='trim')
    for z in (1, -1): s.add(tube([H + A(0, 14, 12 * z), H + A(-5, 26, 19 * z), H + A(-3, 42, 17 * z), H + A(4, 52, 11 * z)], [3.2, 3, 2.2, .3], n=18), GOLD, 'head', k=.5, zone='trim')
    s.add(tube([H + A(-2, 14, 0), H + A(-3, 24, 0)], [11, 6.5], n=10), GOLD, 'head', k=.6, zone='trim'); s.add(ring(tuple(H + A(-3, 24, 0)), 7.4, 1.5), GOLD, 'head', k=.3, zone='trim')
    s.add(tube([H + A(-3, 24, 0), H + A(-3, 33, 0), H + A(-2, 42, 0)], [5, 5.6, .5], n=14), lambda P, u, v, n: mixc('#ff8a2a', '#fff2b0', sm(.1, .7, u)), 'head', k=.5, zone='glow')
    # arms: wide sleeves with a stitched eye, long pale hands
    for z, nm in ((1, 'L'), (-1, 'R')):
        s.bone('a' + nm, (2, 92, 13 * z), 'chest'); s.bone('h' + nm, (18, 70, 27 * z), 'a' + nm); b = [('a' + nm, 0), ('a' + nm, .6), ('h' + nm, 1)]
        s.add(tube([(2, 92, 11 * z), (9, 80, 23 * z), (19, 69, 28 * z), (27, 65, 27 * z)], [7, 7.4, 9.4, 12], n=18), robe, b, k=2); s.add(ring((27, 65, 27 * z), 11.6, 1.6, (.85, -.4, -.1 * z)), GOLD, 'h' + nm, k=.4, zone='trim')
        s.add(ell((17, 73, 37.2 * z), (6.6, 4, 1.8)), '#fff4de', 'h' + nm, k=.2, zone='trim'); s.add(ell((17.4, 73, 38.4 * z), (2.5, 2.8, 1.3)), '#ffb43a', 'h' + nm, k=.1, zone='trim'); s.add(ell((17.6, 73, 39.3 * z), (1.1, 1.6, .7)), '#1a1030', 'h' + nm, k=.1, zone='trim')
        sk = lambda P, u, v, n: mixc('#6a74b0', '#dfe4ff', sm(-.5, .8, n[:, 1]))
        s.add(tube([(26, 65, 27 * z), (34, 61, 26 * z), (39, 60, 25 * z)], [4.4, 3.4, 4.2], n=12), sk, 'h' + nm, k=1.4)
        for i in range(4): q = (i - 1.5) * 2.5; s.add(tube([(39, 60, 25 * z + q), (46, 60 + (2 if z > 0 else -1), 25 * z + q * 1.3), (48 if z < 0 else 45, 53 if z < 0 else 55, 25 * z + q * 1.2)], [1.8, 1.4, .5], n=10), sk, 'h' + nm, k=.7)
    # the lamp staff in his left hand
    s.add(tube([(43, 2, 25), (43, 60, 25), (43, 122, 25)], [1.7, 1.9, 1.6], n=18), lambda P, u, v, n: mixc('#3a2418', '#9a6a40', sm(-.4, .8, n[:, 0])), 'hL', k=.3, zone='trim')
    s.add(tube([(43, 120, 25), (48, 132, 25), (58, 133, 25), (61, 125, 25)], [1.7, 1.6, 1.4, 1], n=16), GOLD, 'hL', k=.3, zone='trim'); s.add(ell((61, 114, 25), (5, 6.6, 5)), lambda P, u, v, n: mixc('#ff9a3a', '#fff4c0', sm(-.6, .6, n[:, 1])), 'hL', k=.3, zone='glow')
    for y, r in ((121.6, 4.2), (106.8, 4)): s.add(ring((61, y, 25), r, 1.3), GOLD, 'hL', k=.3, zone='trim')
    for i in range(5): a = i / 5 * 2 * np.pi; c, q = np.cos(a), np.sin(a); s.add(tube([(61 + 4 * c, 121, 25 + 4 * q), (61 + 6.4 * c, 114, 25 + 6.4 * q), (61 + 4 * c, 107, 25 + 4 * q)], [.7, .7, .7], n=10), GOLD, 'hL', k=.2, zone='trim')
    s.clips['idle'] = (3.2, {'chest': lambda t: (S2(1.5, .2)(t), S2(2)(t), S2(1.4, .1)(t)), 'head': lambda t: (S2(3, .3)(t), S2(16, .1)(t), S2(3, .5)(t)), 'aL': lambda t: (S2(3, .2)(t), 0, S2(3)(t)), 'aR': lambda t: (S2(4, .6)(t), 0, S2(5, .4)(t)), 'body@': lambda t: (0, S2(1.2)(t), 0)})
    lunge(s, .9, 10, {'chest': ((0, 0, 10), (0, 0, -20)), 'aR': ((0, 0, 40), (0, 0, -46)), 'head': ((0, 0, 14), (0, 0, -8))}); return s

@mon
def owl():
    "a sleepless owl: round as a pillow, huge ringed eyes with dark bags under them, ragged ear tufts, patchwork blanket round her shoulders"
    s = Sculpt(); s.zone('', tris=9500, h=.85, size=1024, ao=.7); s.zone('fea', tris=6500, h=.7, size=512, ao=.5); s.zone('trim', tris=2200, h=.6, size=256, ao=.5); s.zone('eye', tris=700, h=.4, size=256, ao=0, light=.1)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 22, 0), 'root'); s.bone('head', (4, 46, 0), 'body')
    def fea(P, u, v, n):
        C = mixc(mixc('#3a3060', '#8a78c0', sm(-.5, .7, n[:, 1])), '#f0e0f4', .9 * sm(.1, .8, n[:, 0]) * sm(50, 38, P[:, 1])); bar = sm(.25, .7, np.sin(P[:, 1] * .95 + 1.3 * np.cos(P[:, 2] * .7))) * sm(.1, .6, n[:, 0]) * sm(44, 38, P[:, 1]); return mixc(C, '#6a5490', .75 * bar)
    s.add(tube([(-4, 12, 0), (0, 22, 0), (2, 36, 0), (4, 46, 0)], [14, 20, 19, 15], n=16), fea, [('body', 0), ('body', .8), ('head', 1)], k=3); s.add(ell((5, 53, 0), (17, 15, 20)), fea, 'head', k=4)
    for z in (1, -1):
        for k_ in range(14): a = k_ / 14 * 2 * np.pi; c, q = np.sin(a), np.cos(a); s.add(tube([(17.6, 54 + 6 * c, 9 * z + 6 * q), (19.2, 54 + 10 * c, 9 * z + 9.4 * q), (16, 54 + 13 * c, 9 * z + 12 * q)], [1.6, 2, .3], n=8, flat=((1, 0, 0), .5)), lambda P, u, v, n: mixc('#f4e4f8', '#8a6ab8', u), 'head', k=.7, zone='fea')
        eyeball(s, (17, 54, 8.6 * z), 7.4, (1, -.02, .16 * z), iris='#ffcf3a', pup=.2, iri=.84, lid=.24, lidc='#5a4080', tilt=-5 * z, rim='#2a1838', glow=.2)
        s.add(tube([(23, 46.8, 4 * z), (23.4, 44.8, 8.6 * z), (21, 46.4, 13.4 * z)], [.9, 1.7, .7], n=12), '#4a2a5e', 'head', k=.6)
        for j in range(3): s.add(tube([(7 - 2 * j, 63, (10 + j * 2) * z), (3 - 4 * j, 73 - j * 2, (16 + j * 3) * z), (-3 - 5 * j, 80 - 5 * j, (20 + 4 * j) * z)], [3.6, 2.8, .2], n=12, flat=((1, 0, 0), .55)), lambda P, u, v, n: mixc('#5a4690', '#f0b0d8', sm(.4, 1, u)), 'head', k=1.2, zone='fea')
        nm = 'L' if z > 0 else 'R'; s.bone('w' + nm, (0, 38, 17 * z), 'body')
        for r in range(3):
            for j in range(5): t = j / 4; s.add(tube([(8 - 15 * t, 38 - 7 * r, (18.5 + 1.2 * r) * z), (6 - 18 * t, 29 - 7 * r, (22.4 + r) * z), (2 - 22 * t, 20 - 6 * r, (21 + r) * z)], [3.6, 3.8, .4], n=10, flat=((0, .2, z), .45)), lambda P, u, v, n: mixc(mixc('#2c2450', '#7a68b4', sm(.0, .6, u)), '#e8c8f0', sm(.8, .95, u)), 'w' + nm, k=.7, zone='fea')
        s.bone('f' + nm, (4, 8, 8 * z), 'body')
        s.add(tube([(2, 12, 8 * z), (4, 5, 8 * z)], [5, 2.6], n=8), fea, 'f' + nm, k=1.6)
        for q in (-1, 0, 1): s.add(tube([(4, 3.4, 8 * z), (10, 3, 8 * z + 3.4 * q), (15, 1.2, 8 * z + 4.6 * q)], [2, 1.7, .3], n=9), '#f0a040', 'f' + nm, k=.6, zone='trim')
    s.add(tube([(20, 51, 0), (25.6, 48, 0), (25, 42.6, 0)], [3.2, 2.6, .3], n=12), lambda P, u, v, n: mixc('#c86a20', '#ffd86a', sm(-.3, .9, n[:, 1])), 'head', k=.5, zone='trim')
    for j in range(5): q = (j - 2) * 5; s.add(tube([(-14, 16, q * .6), (-24, 9, q), (-32, 4, q * 1.5)], [3.6, 3.6, .5], n=10, flat=((.3, 1, 0), .45)), lambda P, u, v, n: mixc('#3a3060', '#a890d8', u), 'body', k=.9, zone='fea')
    def quilt(P, u, v, n): a = np.floor(np.arctan2(P[:, 2], P[:, 0]) * 3.2).astype(int); return np.array([rgb(c) for c in ('#e0605a', '#4aa0a8', '#f0c060', '#c878b8')])[a % 4] * (.75 + .25 * sm(-.3, .8, n[:, 1]))[:, None]
    s.add(ring((2, 39.5, 0), 19.4, 3.1, (.12, 1, 0), (1, .9)), quilt, 'body', k=.8, zone='trim'); s.add(tube([(20, 38, 3), (23, 31, 4), (22, 22, 5)], [3, 4, 3], n=10, flat=((1, 0, 0), .4)), quilt, 'body', k=.8, zone='trim')
    s.clips['idle'] = (2.8, {'head': lambda t: (S2(9, .2)(t), S2(20)(t), S2(4, .4)(t)), 'body@': lambda t: (0, S2(1)(t), 0), 'wL': lambda t: (S2(5, .1)(t), 0, 0), 'wR': lambda t: (-S2(5, .1)(t), 0, 0)})
    lunge(s, .7, 12, {'body': ((0, 0, 12), (0, 0, -26)), 'wL': ((40, 0, 0), (-20, 0, 0)), 'wR': ((-40, 0, 0), (20, 0, 0))}); return s

@mon
def moth():
    "a drowsy moth: a fat fluffy body, four wide wings with closed eyes painted on them, feather antennae, a little nightcap"
    s = Sculpt(); s.zone('', tris=8000, h=.7, size=512, ao=.6); s.zone('wing', tris=7000, h=.7, size=1024, ao=.3, light=.12); s.zone('eye', tris=400, h=.3, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 34, 0), 'root'); s.bone('head', (11, 40, 0), 'body')
    fur = lambda P, u, v, n: mixc(mixc('#8a6ab0', '#fbe8f4', sm(-.6, .5, n[:, 1] + .25 * np.sin(P[:, 0] * 1.5))), '#f0a8c8', .6 * sm(.3, .8, np.sin(P[:, 0] * .8 + 1)) * sm(6, -2, P[:, 0]))
    s.add(tube([(10, 37, 0), (0, 35, 0), (-12, 29, 0), (-22, 21, 0)], [8, 9.4, 8, 2], n=18), fur, 'body', k=2); s.add(ell((14, 42, 0), (8.4, 8, 8.8)), fur, 'head', k=2.4)
    for i in range(12): a = i / 12 * 2 * np.pi; s.add(tube([(6, 38 + 6 * np.sin(a), 6 * np.cos(a)), (10, 38 + 10 * np.sin(a), 10.4 * np.cos(a)), (13, 37 + 12.6 * np.sin(a), 13 * np.cos(a))], [3, 2.7, .3], n=8), fur, 'body', k=1.3)
    for z in (1, -1):
        nm = 'L' if z > 0 else 'R'; s.bone('w' + nm, (1, 40, 6 * z), 'body')
        def pat(cx, cy, r):
            def f(P, u, v, n):
                d = np.hypot(P[:, 0] - cx, np.abs(P[:, 2]) - cy); C = mixc(mixc('#5a4ab0', '#e0a0e0', sm(8, 46, np.abs(P[:, 2]))), '#ffe6b0', sm(r + 1.2, r, d) * .95); lid = np.abs((P[:, 0] - cx) + .09 * ((np.abs(P[:, 2]) - cy) ** 2) - 2.5 ) < 1.1; C = np.where((lid & (np.abs(np.abs(P[:, 2]) - cy) < r * .75))[:, None], rgb('#4a2a70'), C)
                return C * (.85 + .15 * np.sin(np.arctan2(P[:, 0], np.abs(P[:, 2])) * 26))[:, None]
            return f
        s.add(tube([(3, 41, 5 * z), (8, 50, 22 * z), (7, 57, 38 * z), (-4, 59, 47 * z)], [4, 14, 16, 5], n=20, flat=((0, 1, -.35 * z), .07)), pat(7, 33, 8.5), 'w' + nm, k=.8, zone='wing'); s.add(tube([(-3, 38, 5 * z), (-14, 42, 18 * z), (-22, 45, 28 * z), (-32, 45, 31 * z)], [4, 12, 12, 2.4], n=18, flat=((0, 1, -.3 * z), .07)), pat(-17, 23, 6.4), 'w' + nm, k=.8, zone='wing')
        eyeball(s, (19.4, 43, 4.8 * z), 3.3, (.84, 0, .5 * z), iris='#6a3ab0', pup=.5, iri=.9, lid=.6, lidc='#c090c8', tilt=-8 * z)
        s.add(tube([(17, 48.6, 3.4 * z), (22, 56, 8 * z), (27, 58, 14 * z)], [.9, .8, .4], n=14), '#6a4a90', 'head', k=.3)
        for j in range(6): t = j / 5; p = A(18.6 + 7 * t, 51 + 6.4 * t, (4.6 + 8 * t) * z); s.add(tube([p, p + A(-3, 4, 1.4 * z)], [.8, .2], n=6), '#ffd8a0', 'head', k=.2); s.add(tube([p, p + A(3.6, .6, -1.6 * z)], [.8, .2], n=6), '#ffd8a0', 'head', k=.2)
        for j in range(3): s.add(tube([(6 - j * 5, 30, 5 * z), (8 - j * 5, 23, 8 * z), (10 - j * 5, 17, 6 * z)], [1.3, 1, .5], n=9), '#6a4a90', 'body', k=.5)
    cap = lambda P, u, v, n: mixc('#3a62c0', '#8ab8ff', sm(-.2, .8, n[:, 1])) if True else 0
    s.add(ring((13, 49, 0), 6.2, 1.8, (-.15, 1, 0)), '#fff4e0', 'head', k=.5); s.add(tube([(13, 49, 0), (10, 57, 0), (2, 61, 0), (-4, 55, 0)], [6, 4.6, 2.6, 1], n=16), cap, 'head', k=.6); s.add(ell((-5, 52, 0), (2.8, 2.8, 2.8)), '#fff4e0', 'head', k=.3)
    s.clips['idle'] = (1.5, {'wL': lambda t: (-S2(24)(t) - 6, 0, 0), 'wR': lambda t: (S2(24)(t) + 6, 0, 0), 'body@': lambda t: (0, S2(2.4, .25)(t), 0), 'head': lambda t: (0, 0, S2(7, .3)(t))})
    lunge(s, .7, 11, {'body': ((0, 0, 14), (0, 0, -22)), 'wL': ((-40, 0, 0), (30, 0, 0)), 'wR': ((40, 0, 0), (-30, 0, 0))}); return s
