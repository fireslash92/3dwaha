# أهل قاعة المرايا: صقيل مرآة اليد، وقنفذ الشظايا، والخيال الذي بلا وجه
import numpy as np
from kit import *
from regionals import lunge
ALL = {}
def mon(f): ALL[f.__name__] = f; return f
SILVER = lambda P, u, v, n: mixc(mixc('#4a5a86', '#dfe8fa', sm(-.6, .7, n[:, 1] + .2 * n[:, 0])), '#ffffff', .6 * sm(.75, .95, n[:, 1]))
GOLD = lambda P, u, v, n: mixc(mixc('#9a5a1c', '#ffcf5a', sm(-.6, .5, n[:, 1])), '#fff3b8', .7 * sm(.6, .95, n[:, 1]))
def glass(cx, cy, r):   # a polished face: pale sky at the top, deep water below, two slanted gleams
    def f(P, u, v, n):
        y = (P[:, 1] - cy) / r; z = P[:, 2] / r; C = mixc(mixc('#2c4a92', '#7fc4f2', sm(-.9, .3, y)), '#eaf8ff', sm(.2, 1, y)); d = y + z * .8
        return mixc(C, '#ffffff', .75 * np.maximum(sm(.07, .02, np.abs(d - .62)), sm(.03, .01, np.abs(d - .44))))
    return f

@mon
def mirrorling():
    "a hand mirror that got up and walked: a round polished face in a scrolled silver frame, two curious eyes in the glass, a tassel, little arms and bare feet"
    s = Sculpt(); s.zone('', tris=9000, h=.8, size=1024, ao=.7); s.zone('trim', tris=5200, h=.6, size=512, ao=.5); s.zone('eye', tris=700, h=.35, size=128, ao=0, light=.2)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 22, 0), 'root'); s.bone('head', (0, 40, 0), 'body')
    s.add(ell((0, 62, 0), (6.4, 25, 25)), SILVER, 'head', k=2); s.add(ell((4.4, 62, 0), (4.2, 20.6, 20.6)), glass(4, 62, 20), 'head', k=.3)
    s.add(ring((4.6, 62, 0), 22.4, 3.1, (1, 0, 0)), GOLD, 'head', k=.6, zone='trim')
    for i in range(12):
        a = i / 12 * 2 * np.pi; c, q = np.sin(a), np.cos(a); s.add(ell((3.4, 62 + 27 * c, 27 * q), (2.8, 3.5, 3.5)), SILVER if i % 2 else GOLD, 'head', k=.5, zone='trim')
    s.add(tube([(2, 90, 0), (2, 97, 0), (2, 104, 0)], [4.4, 5.4, .4], n=10), GOLD, 'head', k=.7, zone='trim')
    for z in (1, -1):
        s.add(tube([(2, 89, 3 * z), (2, 96, 9 * z), (2, 94, 15 * z), (2, 89, 14 * z), (2, 90.4, 11 * z)], [2.6, 2.5, 2.2, 1.7, 1.1], n=22), GOLD, 'head', k=.5, zone='trim')
        eyeball(s, (7.4, 64, 7.6 * z), 5.4, (1, .02, .1 * z), iris='#3a62c0', pup=.36, iri=.84, lid=.14, lidc='#b8d8f4', rim='#1a2450', glow=.2)
        s.add(tube([(10.4, 73, 4.4 * z), (10.6, 75, 8 * z), (10, 73.6, 12 * z)], [.5, 1.1, .4], n=10), '#2a3a70', 'head', k=.3, zone='trim')
    s.add(tube([(9.4, 53.6, -4), (10, 51.8, 0), (9.4, 54.4, 4.6)], [.5, .95, .5], n=12), '#1a2450', 'head', k=.2, zone='trim')
    s.add(tube([(0, 38, 0), (0, 30, 0), (0, 20, 0), (0, 14, 0)], [6, 7.6, 10.4, 7], n=18), lambda P, u, v, n: mixc(SILVER(P, u, v, n), '#7a5ac0', .55 * sm(.25, .9, np.sin(P[:, 1] * 1.1))), 'body', k=1.6)
    s.add(ring((0, 36, 0), 7, 2.2), GOLD, 'body', k=.5, zone='trim'); s.add(ring((0, 21, 0), 10.6, 1.9), GOLD, 'body', k=.5, zone='trim')
    for z in (1, -1):
        nm = 'L' if z > 0 else 'R'; s.bone('a' + nm, (0, 31, 7 * z), 'body'); s.bone('l' + nm, (0, 13, 5 * z), 'root')
        s.add(tube([(0, 31, 6 * z), (2, 30, 14 * z), (7, 27, 19 * z), (11, 29, 20 * z)], [2.6, 2.3, 2.2, 3.2], n=18), SILVER, 'a' + nm, k=1)
        for q in (-1, 0, 1): s.add(tube([(11, 29, 20 * z), (14.4, 30 + q * 2.2, 20 * z + q * .4)], [1.6, .9], n=6), SILVER, 'a' + nm, k=.8)
        s.add(tube([(0, 14, 4.6 * z), (0, 7, 5.6 * z), (0, 3, 6 * z), (6, 2.6, 6.8 * z)], [3.8, 3, 3.2, 3.6], n=12), SILVER, 'l' + nm, k=1.1)
    for j in range(5): q = (j - 2) * 1.6; s.add(tube([(-9, 24, 0), (-14, 18, q * .6), (-16, 9, q * 1.5)], [1.5, 1.7, 1.1], n=10), lambda P, u, v, n: mixc('#7a2a5a', '#f090c0', sm(-.3, .9, n[:, 1])), 'body', k=.5, zone='trim')
    s.add(ell((-9, 24.5, 0), (3, 3, 3)), GOLD, 'body', k=.5, zone='trim')
    s.clips['idle'] = (1.9, {'head': lambda t: (S2(6, .1)(t), S2(9, .2)(t), S2(3)(t)), 'body@': lambda t: (0, S2(1, .2)(t), 0), 'aL': lambda t: (S2(12)(t), 0, 0), 'aR': lambda t: (-S2(12, .3)(t), 0, 0)})
    lunge(s, .7, 12, {'body': ((0, 0, 16), (0, 0, -24)), 'head': ((0, 0, 18), (0, 0, -14)), 'aL': ((0, 0, 30), (0, 0, -50)), 'aR': ((0, 0, 30), (0, 0, -50))}); return s

@mon
def shardhog():
    "a hedgehog whose quills are splinters of a broken mirror: soft lilac face, wet nose, each shard with its own piece of sky"
    s = Sculpt(); s.zone('', tris=7000, h=.8, size=512, ao=.7); s.zone('shard', tris=6400, h=.7, size=1024, ao=.25, light=.14); s.zone('eye', tris=500, h=.35, size=128, ao=0, light=.05)
    s.bone('root', (0, 0, 0)); s.bone('body', (-2, 18, 0), 'root'); s.bone('head', (16, 18, 0), 'body')
    fur = lambda P, u, v, n: mixc(mixc('#5a4a86', '#cbb8ea', sm(-.5, .6, n[:, 1])), '#fbe9f2', .9 * sm(.15, .7, n[:, 0]) * sm(30, 22, P[:, 1]) + .5 * sm(0, -.7, n[:, 1]))
    s.add(ell((-3, 20, 0), (22, 16, 17)), fur, 'body', k=3); s.add(tube([(10, 20, 0), (20, 18, 0), (29, 15, 0), (34, 15, 0)], [13, 11, 6, 3.6], n=18), fur, 'head', k=3)
    s.add(ell((37, 16, 0), (3, 2.8, 3.2)), '#2a1a3a', 'head', k=.5); s.add(tube([(33, 11.6, -2.6), (34.4, 10.8, 0), (33, 11.6, 2.6)], [.5, .8, .5], n=8), '#5a2a4a', 'head', k=.3)
    for z in (1, -1):
        eyeball(s, (25, 22, 7.2 * z), 4, (.86, .1, .5 * z), iris='#4a7ad8', pup=.44, iri=.9, lid=.18, lidc='#a890cc', rim='#241438')
        s.add(ell((12, 31, 9 * z), (2.6, 5, 4.4)), fur, 'head', k=1); s.add(ell((13.6, 31, 9.4 * z), (1.6, 3.2, 2.8)), '#f0a0c0', 'head', k=.3)
        s.add(ell((27, 15.4, 7 * z), (2, 1.8, 1.6)), '#f2a8c4', 'head', k=1)
        for x, nm in ((11, 'f'), (-13, 'b')):
            b = nm + ('L' if z > 0 else 'R'); s.bone(b, (x, 10, 9 * z), 'body'); s.add(tube([(x, 11, 9 * z), (x + 1, 4, 10 * z), (x + 5, 2.6, 10.6 * z)], [4.6, 3.3, 2.9], n=10), fur, b, k=1.4)
    R = np.random.RandomState(7)
    for i in range(8):
        for j in range(9):
            a = (j / 8 - .5) * 2.5; t = i / 7; x = 9 - 30 * t; q = np.sin(np.pi * (.22 + .66 * t)); base = A(x, 20 + 14 * np.cos(a) * q, 16 * np.sin(a) * q); d = unit(A(-.55 - .5 * t + R.uniform(-.1, .1), np.cos(a) * 1.05 + R.uniform(-.1, .1), np.sin(a) * 1.1)); L = R.uniform(12, 19) * (.75 + .5 * q)
            sky = R.randint(3); f = unit(np.cross(d, A(0, .3, 1)) + R.uniform(-.3, .3, 3))
            s.add(tube([base, base + d * L * .55, base + d * L], [2.3, 3.5, .25], n=5, flat=(tuple(f), .3)), lambda P, u, v, n, sky=sky: mixc(mixc(('#3a62b0', '#5a4ab8', '#2a8aa8')[sky], ('#a8dcff', '#d8c0ff', '#a8f4f0')[sky], sm(-.4, .6, n[:, 1] + .3 * n[:, 2])), '#ffffff', .9 * sm(.82, .97, u) + .35 * sm(.5, .9, n[:, 1])), 'body', k=.3, zone='shard')
    s.clips['idle'] = (1.5, {'head': lambda t: (0, S2(7, .2)(t), S2(6)(t)), 'body@': lambda t: (0, S2(.8)(t), 0), 'body': lambda t: (S2(2, .3)(t), 0, 0)})
    lunge(s, .65, 16, {'body': ((0, 0, 20), (0, 0, -40)), 'head': ((0, 0, 20), (0, 0, -30))}); return s

@mon
def faceless():
    "his own reflection, left behind in the water: a boy of quicksilver with Nasser's tousled hair and red scarf, a smooth mirror where the face should be, a cracked halo of stolen masks turning behind him, one mask held out in his hand"
    s = Sculpt(); s.zone('', tris=13000, h=1.05, size=1024, ao=.7, light=.06); s.zone('mask', tris=7000, h=.8, size=1024, ao=.5); s.zone('glow', tris=1500, h=.7, size=128, ao=0, light=.4)
    s.bone('root', (0, 0, 0)); s.bone('skirt', (0, 58, 0), 'root'); s.bone('body', (0, 70, 0), 'root'); s.bone('head', (2, 112, 0), 'body'); s.bone('ring', (-12, 116, 0), 'body')
    def merc(P, u, v, n):
        w = np.sin(P[:, 1] * .16 + 2.2 * np.sin(P[:, 0] * .09 + P[:, 2] * .11)); C = mixc(mixc('#2c3a72', '#a8c0ee', sm(-.7, .6, n[:, 1] * .7 + n[:, 0] * .5 + .25 * w)), '#f6fbff', .8 * sm(.55, .95, n[:, 1] * .6 + n[:, 0] * .5 + .3 * w)); return mixc(C, '#6a4ac0', .35 * sm(30, 0, P[:, 1]))
    # the robe, running into a pool at the hem
    s.add(cut(tube([(0, 92, 0), (0, 74, 0), (-1, 46, 0), (-2, 20, 0), (-2, 4, 0)], [16, 18, 22, 28, 35], n=26, flat=((1, 0, 0), .84)), (0, 1, 0), (0, -1, 0)), merc, [('body', 0), ('body', .3), ('skirt', .6), ('skirt', .85), ('root', 1)], k=3)
    for i in range(11): a = i / 11 * 2 * np.pi; r = 36 + 7 * np.sin(i * 2.3); s.add(ell((-2 + r * np.cos(a), 3.4, r * 1.06 * np.sin(a)), (11, 3.2, 9)), merc, 'root', k=4)
    for i in range(9): a = i / 9 * 2 * np.pi; c, q = np.cos(a), np.sin(a); s.add(tube([(14 * c, 70, 16 * q), (19 * c, 46, 23 * q), (28 * c, 18, 33 * q)], [1.6, 2.6, 1.2], n=14), merc, [('body', 0), ('skirt', .6), ('root', 1)], k=3)
    s.add(tube([(0, 88, -15), (0, 95, -6), (0, 95, 6), (0, 88, 15)], [8, 10, 10, 8], n=12), merc, 'body', k=3); s.add(tube([(0, 96, 0), (1, 106, 0)], [6, 5.4], n=6), merc, 'body', k=2)
    RED = lambda P, u, v, n: mixc('#8a1420', '#f04a4a', sm(-.5, .8, n[:, 1]))   # his red scarf is the only thing that kept its colour
    s.add(ring((1, 101, 0), 9.4, 3.6, (.1, 1, 0)), RED, 'body', k=.8, zone='mask'); s.add(tube([(10, 100, 4), (16, 92, 7), (17, 84, 8)], [3.4, 4, 1], n=10, flat=((1, 0, 0), .5)), RED, 'body', k=.8, zone='mask')
    # the head: his hair, and nothing under it
    s.add(ell((2, 124, 0), (16, 18, 15.6)), merc, 'head', k=2); s.add(ell((8.6, 122, 0), (11.4, 14.4, 12.6)), glass(8, 122, 14), 'head', k=.3)
    for i in range(22): a = i / 22 * 2 * np.pi; c, q = np.sin(a), np.cos(a); s.add(ell((15.6 - 2.6 * abs(q) ** 2, 122 + 14.6 * c, 12.6 * q), (1.1, 1.3, 1.3)), SILVER, 'head', k=.6, zone='mask') if c < .55 else None
    HAIR = lambda P, u, v, n: mixc(mixc('#1e2858', '#7a98dc', sm(-.5, .7, n[:, 1] + .3 * np.sin(P[:, 2] * .8 + P[:, 0] * .4))), '#f2f8ff', .7 * sm(.7, .97, n[:, 1] * .8 + n[:, 0] * .4))
    s.add(ell((-2, 131, 0), (17, 13.6, 17.6)), HAIR, 'head', k=2, zone='mask')
    for p in ([(2, 142, 2), (16, 144, 8), (21, 137, 13), (19, 130, 15)], [(4, 143, -2), (18, 145, -3), (23, 138, 2), (21.4, 132, 5)], [(3, 142, -6), (15, 142, -12), (19, 134, -15), (16, 127, -17)], [(-2, 138, 12), (6, 138, 20), (6, 129, 22), (3, 120, 20)], [(-2, 138, -12), (4, 138, -20), (5, 128, -22), (2, 119, -19.6)],
              [(-6, 142, 0), (-4, 152, -4), (4, 157, -7)], [(-6, 142, 4), (-10, 151, 7), (-6, 157, 12)], [(-12, 138, 6), (-20, 134, 12), (-23, 125, 14)], [(-12, 138, -6), (-21, 135, -10), (-24, 126, -11)], [(-14, 132, 0), (-22, 126, 1), (-23, 116, 2)]):
        s.add(tube(p, [6.4, 5.2, 3.2, .5][:len(p)] if len(p) == 4 else [6, 4, .5], n=14), HAIR, 'head', k=1.6, zone='mask')
    # the arms: one hanging and dripping, the other holding out a face
    for z in (1, -1):
        nm = 'L' if z > 0 else 'R'; s.bone('a' + nm, (0, 91, 17 * z), 'body')
        pts = [(0, 92, 16 * z), (6, 78, 25 * z), (24, 72, 27 * z), (37, 76, 24 * z)] if z > 0 else [(0, 92, 16 * z), (1, 76, 26 * z), (4, 58, 30 * z), (8, 46, 30 * z)]
        s.add(tube(pts, [8, 7.6, 7.4, 5], n=20), merc, 'a' + nm, k=3); e = A(*pts[-1]); d = unit(e - A(*pts[-2]))
        for q in (-1, 0, 1): s.add(tube([e, e + d * 6 + A(0, q * 2, q * 2.6), e + d * 11 + A(0, q * 2.4 - 1, q * 3.4)], [3.2, 2.1, .9], n=8), merc, 'a' + nm, k=1.4)
        for j in range(3): s.add(ell(e + A(1 + j, -10 - 9 * j, j * z), (1.7 - .3 * j, 2.9 - .5 * j, 1.7 - .3 * j)), merc, 'a' + nm, k=.4)
    def mask(c, R, k, col, kind, bone):   # small theatre masks with empty eyes
        c = A(*c); M = lambda x, y, z: c + R @ (A(x, y, z) * k)
        C = lambda P, u, v, n: mixc(mixc(mixc(col, '#1a1438', .55), col, sm(-.5, .4, n[:, 1] + n[:, 0] * .5)), '#ffffff', .45 * sm(.6, .95, n[:, 0] * .6 + n[:, 1] * .6))
        s.add(ell(M(0, 0, 0), (3.4 * k, 10 * k, 8 * k), R), C, bone, k=.5, zone='mask')
        for z in (1, -1): s.add(ell(M(3, 2.4, 3.2 * z), (1.6 * k, 1.5 * k, 2 * k), R), '#0c0a20', bone, k=.15, zone='mask'); s.add(tube([M(3.4, 5.4, 1.6 * z), M(3.2, 6.2 + kind, 4.8 * z)], [.5 * k, .4 * k], n=6), '#2a1c40', bone, k=.2, zone='mask')
        s.add(tube([M(3.2, -3.6 + kind, -3), M(3.8, -4.4 - kind, 0), M(3.2, -3.6 + kind, 3)], [.4 * k, 1 * k, .4 * k], n=10), '#2a0c20', bone, k=.2, zone='mask')
    mask((52, 82, 23), np.eye(3), 1.25, '#e0b088', .6, 'aL')
    cols = ('#e6d08a', '#7ad0c8', '#a890e8', '#f0a860', '#ff8a6a', '#8fb0ff', '#9ae0b0', '#ffcf5a')
    s.add(ring((-13, 118, 0), 40, 1.5, (1, 0, 0)), '#9ad8ff', 'ring', k=.4, zone='glow')
    for i, c in enumerate(cols): a = (i + .5) / 8 * 2 * np.pi; mask((-12, 118 + 40 * np.sin(a), 40 * np.cos(a)), rot(rx=0), 1.0, c, 1.2 if i % 2 else -1.0, 'ring')
    s.clips['idle'] = (4.0, {'ring': lambda t: (360 * t, 0, 0), 'head': lambda t: (S2(5, .2)(t), S2(8)(t), S2(3, .4)(t)), 'body@': lambda t: (0, S2(1.6)(t), 0), 'aL': lambda t: (0, 0, S2(5, .1)(t)), 'aR': lambda t: (S2(6, .3)(t), 0, 0), 'skirt': lambda t: (S2(2)(t), 0, S2(2, .25)(t))})
    lunge(s, .8, 20, {'body': ((0, 0, 14), (0, 0, -24)), 'head': ((0, 0, 12), (0, 0, -16)), 'aL': ((0, 0, 40), (0, 0, -46)), 'aR': ((0, 0, 60), (0, 0, -60))}); return s
