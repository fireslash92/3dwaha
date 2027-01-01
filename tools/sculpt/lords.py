# أهل قلب الغبش: من بلا وجه، وكومة الأقنعة، وصاحب الوجوه، والرجل الذي كان تحتها كلها
import numpy as np
from kit import *
from regionals import lunge
from mirrors import GOLD
ALL = {}
def mon(f): ALL[f.__name__] = f; return f
def cloth(lo, hi, rim='#ffffff', fq=.5):
    return lambda P, u, v, n: mixc(mixc(mixc(lo, hi, sm(-.7, .7, n[:, 1] * .7 + n[:, 0] * .45)), lo, .35 * sm(.2, .9, np.sin(P[:, 1] * fq * .3 + P[:, 2] * fq))), rim, .35 * sm(.7, .97, n[:, 1]))
SKIN = lambda P, u, v, n: mixc('#8a5638', '#dca27a', sm(-.6, .6, n[:, 1] * .6 + n[:, 0] * .6))
def mask(s, c, R, k, col, kind, bone, zone='mask'):   # a theatre mask with empty eyes: kind above 0 laughs, below 0 weeps
    c = A(*c); M = lambda x, y, z: c + R @ (A(x, y, z) * k)
    C = lambda P, u, v, n: mixc(mixc(mixc(col, '#1a1438', .5), col, sm(-.5, .4, n[:, 1] + n[:, 0] * .5)), '#ffffff', .45 * sm(.6, .95, n[:, 0] * .6 + n[:, 1] * .6))
    s.add(ell(M(0, 0, 0), (3.4 * k, 10 * k, 8 * k), R), C, bone, k=.5, zone=zone)
    for z in (1, -1): s.add(ell(M(3, 2.4, 3.2 * z), (1.6 * k, 1.5 * k, 2 * k), R), '#0c0a20', bone, k=.15, zone=zone); s.add(tube([M(3.2, 5.6 + .6 * abs(kind), 1.6 * z), M(3.1, 6.4 - .4 * kind, 4.8 * z)], [.5 * k, .35 * k], n=6), '#2a1c40', bone, k=.2, zone=zone)
    s.add(tube([M(3.2, -3.8 + kind, -3.2), M(3.9, -4.2 - kind, 0), M(3.2, -3.8 + kind, 3.2)], [.45 * k, 1 * k, .45 * k], n=10), '#2a0c20', bone, k=.2, zone=zone)

@mon
def husk():
    "one of the villagers with the face taken off: a small hooded cloak, a smooth egg of pale wax where a face should be, two hands feeling for it, a name tag with nothing written"
    s = Sculpt(); s.zone('', tris=8000, h=.8, size=1024, ao=.75); s.zone('wax', tris=1400, h=.6, size=256, ao=.3, light=.22)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 26, 0), 'root'); s.bone('head', (0, 48, 0), 'body'); CL = cloth('#3c3658', '#9a90c4', '#d8d0f4')
    s.add(cut(tube([(0, 50, 0), (0, 38, 0), (-1, 20, 0), (-2, 2, 0)], [9, 12, 17, 23], n=22), (0, 1, 0), (0, -1, 0)), CL, [('body', 0), ('body', .5), ('root', 1)], k=2)
    for i in range(9): a = i / 9 * 2 * np.pi; c, q = np.cos(a), np.sin(a); s.add(tube([(11 * c, 36, 11 * q), (17 * c - 1, 18, 17 * q), (22 * c - 2, 3, 22 * q)], [1.3, 2.1, 1.4], n=10), CL, [('body', 0), ('root', 1)], k=2)
    s.add(ell((-2, 60, 0), (15, 16, 15.4)), CL, 'head', k=2); s.add(tube([(-6, 70, 0), (-13, 77, 0), (-20, 74, 0)], [9, 5.4, 1], n=12), CL, 'head', k=3)
    s.add(ring((6.4, 59, 0), 11.6, 2.5, (1, .05, 0)), cloth('#5a5088', '#c8bcf0'), 'head', k=1.2)
    s.add(ell((5.4, 58.6, 0), (8.6, 11.8, 10.6)), lambda P, u, v, n: mixc(mixc('#a89cc0', '#f4ecf2', sm(-.5, .6, n[:, 1] * .5 + n[:, 0] * .7)), '#c0b0d0', .3 * sm(3, 0, np.abs(P[:, 1] - 61 - .2 * np.abs(P[:, 2])))), 'head', k=.4, zone='wax')
    for z in (1, -1):
        nm = 'L' if z > 0 else 'R'; s.bone('a' + nm, (0, 43, 9 * z), 'body'); s.add(tube([(0, 43, 8 * z), (5, 37, 15 * z), (14, 41, 13 * z)], [4.4, 4.6, 5.4], n=14), CL, 'a' + nm, k=2)
        for q in (-1, 0, 1): s.add(tube([(15, 42, 12.6 * z), (19, 45 + q * 1.4, 11 * z + q * 1.7), (20.6, 49 + q, 9.6 * z + q * 2)], [2.3, 1.7, .9], n=8), '#e8dcea', 'a' + nm, k=.8, zone='wax')
    s.add(tube([(10.4, 45, -4), (13.4, 39, 0), (10.4, 45, 4)], [.5, .5, .5], n=12), '#c8a050', 'body', k=.3); s.add(ell((14, 35.4, 0), (1.2, 4, 5)), '#e8d8b0', 'body', k=.3)
    s.clips['idle'] = (3.2, {'head': lambda t: (S2(5, .2)(t), S2(14)(t), S2(4, .4)(t)), 'body@': lambda t: (0, S2(.9)(t), 0), 'aL': lambda t: (0, 0, S2(9, .1)(t)), 'aR': lambda t: (0, 0, S2(9, .5)(t))})
    lunge(s, .7, 12, {'body': ((0, 0, 12), (0, 0, -26)), 'aL': ((0, 0, 40), (0, 0, -40)), 'aR': ((0, 0, 40), (0, 0, -40))}); return s

@mon
def maskling():
    "three dropped masks that learned to walk: a big laughing one in front, a weeping one on its shoulder, a sly one behind, on six long porcelain fingers"
    s = Sculpt(); s.zone('', tris=6000, h=.8, size=1024, ao=.7); s.zone('mask', tris=7000, h=.6, size=1024, ao=.5)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 24, 0), 'root'); s.bone('head', (6, 34, 0), 'body'); s.bone('two', (-4, 46, 12), 'body'); s.bone('three', (-10, 40, -12), 'body')
    DK = cloth('#1c1638', '#5a4a92', '#a890e8'); PO = cloth('#8a7aa8', '#f4eef6')
    s.add(ell((-4, 30, 0), (13, 11, 14)), DK, 'body', k=3)
    mask(s, (9, 36, 0), rot(rz=6), 2.1, '#f0c060', 1.3, 'head'); mask(s, (-3, 55, 15), rot(ry=-28, rz=12), 1.25, '#7fb8f0', -1.2, 'two'); mask(s, (-8, 52, -15), rot(ry=34, rz=16), 1.15, '#f08aa8', .5, 'three')
    s.add(tube([(-4, 36, 6), (-6, 46, 13)], [4, 3], n=8), DK, 'two', k=2); s.add(tube([(-5, 36, -6), (-11, 44, -14)], [4, 3], n=8), DK, 'three', k=2)
    for z in (1, -1):
        for i, x in enumerate((9, -3, -15)):
            b = 'l%d%s' % (i, 'L' if z > 0 else 'R'); s.bone(b, (x * .6 - 2, 27, 10 * z), 'body'); p = [(x * .6 - 2, 27, 9 * z), (x - 1, 36, 20 * z), (x * 1.5, 20, 29 * z), (x * 1.8, 1.4, 32 * z)]
            s.add(tube(p, [4, 3.4, 2.7, 1], n=18), PO, b, k=1.4); s.add(ell(p[1], (3.9, 3.9, 3.9)), PO, b, k=1); s.add(ell(p[2], (3.2, 3.2, 3.2)), PO, b, k=1)
    for q in (-5, 0, 5): s.add(tube([(-15, 32, q), (-25, 30, q * 1.5), (-33, 22 + q * .4, q * 2.2)], [2, 2.6, .5], n=12, flat=((0, 1, 0), .4)), lambda P, u, v, n: mixc('#a81c3a', '#ff6a7a', sm(-.4, .8, n[:, 1])), 'body', k=.8, zone='mask')
    L = lambda a, p: (lambda t: (S2(a, p)(t), 0, S2(a * .7, p + .2)(t)))
    s.clips['idle'] = (1.5, dict({'head': lambda t: (S2(5, .1)(t), S2(7)(t), 0), 'two': lambda t: (S2(9, .3)(t), 0, S2(6)(t)), 'three': lambda t: (S2(9, .6)(t), 0, S2(6, .4)(t)), 'body@': lambda t: (0, S2(1.4)(t), 0)}, **{'l%d%s' % (i, q): L(5, i * .3 + (.5 if q == 'L' else 0)) for i in range(3) for q in 'LR'}))
    lunge(s, .6, 18, {'body': ((0, 0, 20), (0, 0, -30)), 'head': ((0, 0, 24), (0, 0, -30)), 'two': ((0, 0, 30), (0, 0, -40)), 'three': ((0, 0, 30), (0, 0, -40))}); return s

@mon
def facelord():
    "the Lord of Faces: a tower of a cloak scaled with stolen masks, four long arms, a great golden mask split down the middle, laughing on one side and weeping on the other, antlers of white hands, and a wheel of moons behind"
    s = Sculpt(); s.zone('', tris=14000, h=1.3, size=1024, ao=.75); s.zone('mask', tris=17000, h=.95, size=2048, ao=.5); s.zone('trim', tris=8000, h=1, size=1024, ao=.5); s.zone('glow', tris=1600, h=.8, size=128, ao=0, light=.4)
    s.bone('root', (0, 0, 0)); s.bone('skirt', (0, 60, 0), 'root'); s.bone('body', (0, 92, 0), 'root'); s.bone('head', (6, 142, 0), 'body'); s.bone('ring', (-16, 138, 0), 'body')
    DK = cloth('#120e2c', '#4a3a82', '#a88af0', .22); PO = cloth('#8a7aa8', '#f8f2f6')
    s.add(cut(tube([(0, 128, 0), (0, 104, 0), (-3, 70, 0), (-6, 34, 0), (-8, 3, 0)], [20, 24, 32, 45, 58], n=28, flat=((1, 0, 0), .86)), (0, 1, 0), (0, -1, 0)), DK, [('body', 0), ('body', .25), ('skirt', .55), ('skirt', .8), ('root', 1)], k=3)
    for i in range(12): a = i / 12 * 2 * np.pi; c, q = np.cos(a), np.sin(a); s.add(tube([(24 * c, 92, 28 * q), (36 * c - 4, 48, 42 * q), (52 * c - 8, 4, 60 * q)], [2, 4, 5], n=14), DK, [('body', 0), ('skirt', .5), ('root', 1)], k=4)
    # the scales: rows of faces, each one somebody's
    cols = ('#e6c88a', '#7ac8c0', '#a890e8', '#f0a860', '#f08a7a', '#8fb0ff', '#9ae0b0', '#f0c8d8', '#d8d0c0'); R = np.random.RandomState(19); j = 0
    for y, rx, rz, n, k in ((22, 52, 58, 11, 1.25), (43, 44, 50, 10, 1.15), (63, 36, 42, 9, 1.05), (82, 30, 35, 8, .92)):
        for i in range(n):
            a = ((i + .5 * (j % 2)) / (n - 1) - .5) * 4.1; c, q = np.cos(a), np.sin(a)
            mask(s, (rx * c - 5, y, rz * q), rot(ry=-np.degrees(a)) @ rot(rz=15) @ rot(rx=R.uniform(-15, 15)), k, cols[R.randint(9)], R.uniform(.6, 1.3) * (1 if R.rand() < .5 else -1), 'skirt' if y > 50 else 'root')
        j += 1
    # shoulders, collar, sash
    s.add(tube([(-2, 122, -34), (0, 134, -16), (0, 136, 0), (0, 134, 16), (-2, 122, 34)], [10, 14, 15, 14, 10], n=18), DK, 'body', k=4)
    for z in (1, -1):
        for i in range(4): s.add(tube([(2 - i * 5, 132, (25 + i * 4) * z), (0 - i * 7, 143 + i, (34 + i * 5) * z), (-4 - i * 8, 148 + 2 * i, (44 + i * 4) * z)], [4.6, 3.2, .5], n=10), GOLD, 'body', k=.9, zone='trim')
    s.add(ring((0, 127, 0), 23, 3, (.12, 1, 0)), GOLD, 'body', k=.6, zone='trim'); s.add(ell((23, 122, 0), (4, 8, 7)), lambda P, u, v, n: mixc('#8a1c5a', '#ff7ad0', sm(-.4, .8, n[:, 1] + n[:, 0] * .4)), 'body', k=.4, zone='glow')
    # four arms
    for z in (1, -1):
        for up in (1, 0):
            b = ('u' if up else 'd') + ('L' if z > 0 else 'R'); s.bone(b, (0, 126 if up else 108, 30 * z), 'body')
            p = [(0, 126, 30 * z), (4, 124, 54 * z), (22, 116, 74 * z), (42, 122, 78 * z)] if up else [(2, 110, 26 * z), (10, 90, 44 * z), (34, 82, 46 * z), (52, 88, 38 * z)]
            s.add(tube(p, [9, 7.4, 6, 4.6], n=24), DK, b, k=2.5); e, d = A(*p[-1]), unit(A(*p[-1]) - A(*p[-2])); s.add(ring(tuple(e - d * 3), 5.6, 1.8, tuple(d)), GOLD, b, k=.5, zone='trim')
            side = unit(np.cross(d, A(0, 1, 0)))
            for q in (-1.5, -.5, .5, 1.5): s.add(tube([e, e + d * 8 + side * q * 3.4, e + d * 16 + side * q * 4.6 + A(0, -2, 0), e + d * 22 + side * q * 3.6 + A(0, -7, 0)], [3.4, 2.5, 2, .5], n=14), PO, b, k=1, zone='trim')
            if up: mask(s, tuple(e + d * 15 + A(6, 2, 0)), rot(ry=-14 * z), 1.6, '#e6a070' if z > 0 else '#9ab8e8', 1.2 * z, b)
    # the great face, in two halves that do not agree
    s.add(tube([(0, 134, 0), (4, 146, 0)], [9, 9], n=8), DK, 'head', k=2); s.add(ell((2, 164, 0), (17, 24, 20)), DK, 'head', k=2); s.add(tube([(-4, 184, 0), (-16, 176, 0), (-24, 150, 0), (-22, 126, 0)], [12, 15, 15, 8], n=18), DK, 'head', k=4)
    def split(P, u, v, n):
        g = mixc(mixc('#9a5a1c', '#ffcf5a', sm(-.6, .5, n[:, 1])), '#fff3b8', .7 * sm(.5, .95, n[:, 1] * .6 + n[:, 0] * .5)); w = mixc(mixc('#5a5a92', '#e8e4f8', sm(-.6, .5, n[:, 1])), '#ffffff', .7 * sm(.5, .95, n[:, 1] * .6 + n[:, 0] * .5))
        z = P[:, 2] + 1.8 * np.sin(P[:, 1] * .55) + 1.1 * np.sin(P[:, 1] * 1.3); return mixc(mixc(g, w, sm(-.3, .3, z)), '#1a0c2c', sm(1.1, .5, np.abs(z)))
    s.add(ell((10, 164, 0), (12.6, 25, 19.6)), split, 'head', k=.5, zone='trim')
    for z in (1, -1):
        s.add(ell((20.4, 169, 7.6 * z), (3.6, 3.4, 5)), '#0c0820', 'head', k=.2, zone='trim'); s.add(ell((22.6, 169, 7.6 * z), (1.8, 1.9, 2.1)), '#ffd0f4', 'head', k=.2, zone='glow')
        s.add(tube([(21.6, 175 + 2 * z, 3 * z), (21.4, 179 - 1.5 * z, 8 * z), (17.4, 176 - 2 * z, 14 * z)], [.8, 1.8, .5], n=10), '#3a1c50', 'head', k=.3, zone='trim')
    s.add(tube([(18, 156.4, -11), (22.4, 151.5, -5.5), (22.8, 152.4, 0), (22.2, 153.6, 5), (17.6, 146.6, 10)], [.8, 1.9, 1.5, 1.8, .7], n=20), '#2a0820', 'head', k=.3, zone='trim'); s.add(tube([(22.6, 166, 0), (24.8, 160.5, 0), (22.6, 158.6, 0)], [1.2, 2.3, 1.2], n=8), split, 'head', k=.6, zone='trim')
    s.add(tube([(22, 163.6, 9), (22.4, 158, 9.6), (20.6, 153, 10)], [.6, 1.3, 1.7], n=8), '#9adcff', 'head', k=.3, zone='glow')
    # antlers that end in hands
    for z in (1, -1):
        T = [A(0, 184, 8 * z), A(-4, 202, 20 * z), A(-2, 218, 26 * z)]; s.add(tube(T, [4.4, 3.6, 3], n=16), PO, 'head', k=1, zone='trim'); s.add(tube([T[1], T[1] + A(5, 7, 13 * z), T[1] + A(8, 18, 19 * z)], [3, 2.4, 2], n=12), PO, 'head', k=1, zone='trim')
        for e in (T[2], T[1] + A(8, 18, 19 * z)):
            for q in (-1.5, -.5, .5, 1.5): s.add(tube([e, e + A(1, 6, q * 2.4), e + A(3, 12 - abs(q), q * 3.6)], [2.2, 1.6, .5], n=8), PO, 'head', k=.8, zone='trim')
    # the wheel of moons
    s.add(ring((-18, 142, 0), 62, 1.8, (1, 0, 0)), '#c8a0ff', 'ring', k=.4, zone='glow')
    for i in range(12): a = i / 12 * 2 * np.pi; s.add(ell((-18, 142 + 62 * np.sin(a), 62 * np.cos(a)), (2.4, 5.6, 5.6) if i % 3 == 0 else (1.8, 3, 3)), '#ffe6b0' if i % 3 == 0 else '#f0d8ff', 'ring', k=.3, zone='glow')
    s.clips['idle'] = (5.0, {'ring': lambda t: (-360 * t, 0, 0), 'head': lambda t: (S2(5, .2)(t), S2(6)(t), S2(2.4, .4)(t)), 'body@': lambda t: (0, S2(2)(t), 0), 'uL': lambda t: (S2(5)(t), 0, S2(6, .2)(t)), 'uR': lambda t: (S2(-5, .1)(t), 0, S2(6, .5)(t)), 'dL': lambda t: (0, S2(5, .3)(t), S2(5)(t)), 'dR': lambda t: (0, S2(5, .7)(t), S2(5, .4)(t)), 'skirt': lambda t: (S2(1.6, .2)(t), 0, 0)})
    lunge(s, .9, 18, {'body': ((0, 0, 10), (0, 0, -20)), 'head': ((0, 0, 12), (0, 0, -16)), 'uL': ((0, 0, 30), (0, 0, -60)), 'uR': ((0, 0, 30), (0, 0, -60)), 'dL': ((0, 0, 30), (0, 0, -30)), 'dR': ((0, 0, 30), (0, 0, -30))}); return s

@mon
def khatir():
    "the man under all of them: thin, old, barefoot, a patched dishdasha too big for him, a worn kumma, tired kind eyes, one cracked mask held against his chest"
    s = Sculpt(); s.zone('', tris=12000, h=.9, size=1024, ao=.75); s.zone('mask', tris=4200, h=.6, size=512, ao=.4); s.zone('eye', tris=700, h=.35, size=128, ao=0, light=.1)
    s.bone('root', (0, 0, 0)); s.bone('skirt', (0, 42, 0), 'root'); s.bone('body', (0, 56, 0), 'root'); s.bone('head', (6, 88, 0), 'body')
    base = cloth('#8a8298', '#efe8dc', '#ffffff', .4)
    def robe(P, u, v, n):
        C = base(P, u, v, n)
        for c, r, col in ((A(20, 30, 10), 7, '#8a9ac8'), (A(17, 46, -9), 6, '#c89a8a'), (A(24, 16, -12), 7, '#9ab89a')): d = np.abs(P - c).max(1); C = mixc(mixc(C, col, .8 * sm(r, r - .8, d)), '#4a4258', .8 * sm(.7, .3, np.abs(d - r + .6)))
        return C
    s.add(cut(tube([(3, 84, 0), (1, 70, 0), (0, 44, 0), (-1, 8, 0)], [12, 15, 17, 25], n=26, flat=((1, 0, 0), .86)), (0, 7, 0), (0, -1, 0)), robe, [('body', 0), ('body', .35), ('skirt', .65), ('root', 1)], k=2.5)
    for i in range(8): a = i / 8 * 2 * np.pi; c, q = np.cos(a), np.sin(a); s.add(tube([(13 * c, 52, 15 * q), (17 * c, 30, 20 * q), (21 * c, 9, 25 * q)], [1, 2, 1.4], n=12), robe, [('skirt', 0), ('root', 1)], k=3)
    for z in (1, -1):
        s.add(tube([(0, 10, 7 * z), (1, 3, 7.4 * z), (9, 2.4, 8.4 * z)], [3.6, 3.2, 3], n=10), SKIN, 'root', k=1.2)
        nm = 'L' if z > 0 else 'R'; s.bone('a' + nm, (2, 80, 13 * z), 'body'); p = [(2, 81, 12 * z), (4, 66, 20 * z), (15, 61, 15 * z), (20, 63, 7 * z)] if z > 0 else [(2, 81, 12 * z), (5, 64, 21 * z), (16, 58, 17 * z), (21, 57, 8 * z)]
        s.add(tube(p, [6.6, 6.4, 6.6, 5.6], n=20), robe, 'a' + nm, k=2); e = A(*p[-1])
        for q in (-1.5, -.5, .5, 1.5): s.add(tube([e, e + A(4, q * 1.8, -4 * z), e + A(4.4, q * 2.2, -8 * z)], [2.6, 1.7, 1], n=8), SKIN, 'a' + nm, k=.9)
    mask(s, (24, 62, 0), rot(rz=-6), 1.0, '#f0c060', 1.2, 'body'); s.add(tube([(28, 69, 1), (28.4, 64, -1), (28, 60, 1.4), (27, 54, 0)], [.35, .5, .4, .3], n=14), '#2a1030', 'body', k=.1, zone='mask')
    s.add(tube([(3, 84, 0), (6, 92, 0)], [5.6, 5.2], n=8), SKIN, 'head', k=2); s.add(ell((8, 104, 0), (13.6, 15, 13)), SKIN, 'head', k=1.5); s.add(ell((21.6, 101.4, 0), (3.2, 3.4, 2.7)), SKIN, 'head', k=1.6)
    BE = cloth('#a8a0b4', '#ffffff', '#ffffff', 1.4)
    s.add(tube([(7, 101, -12.4), (14, 92.5, -8.4), (18.4, 88.4, 0), (14, 92.5, 8.4), (7, 101, 12.4)], [2.6, 4.2, 5.6, 4.2, 2.6], n=24), BE, 'head', k=1.6); s.add(tube([(17, 88, 0), (18, 81, 0), (16, 76, 0)], [5, 3.6, .7], n=10), BE, 'head', k=1.6)
    for z in (1, -1):
        s.add(tube([(21.6, 97.4, .6 * z), (20.6, 96.6, 4.4 * z), (17.6, 94.6, 8 * z)], [1.3, 1.5, .5], n=10), BE, 'head', k=.5); s.add(ell((7, 103, 13 * z), (3, 4.2, 2)), SKIN, 'head', k=1)
        eyeball(s, (18.2, 106, 5.2 * z), 3.2, (.95, -.06, .22 * z), iris='#6a4a2a', pup=.4, iri=.84, lid=.36, lidc='#b88060', rim='#2a1810')
        s.add(tube([(20.6, 110.4, 2.4 * z), (20.6, 111.6, 5.6 * z), (17.4, 109, 9.4 * z)], [.9, 1.5, .7], n=10), BE, 'head', k=.5)
    def km(P, u, v, n):
        a = np.arctan2(P[:, 2], P[:, 0] - 6) * 9; C = mixc('#9a92a8', '#f4efe6', sm(-.6, .5, n[:, 1] + n[:, 0] * .5)); return mixc(C, '#6a5aa8', .75 * sm(.9, .4, np.abs(P[:, 1] - 118.4 - 2 * np.abs(((a / np.pi) % 2) - 1))))
    s.add(cut(cut(tube([(6, 112, 0), (5.4, 120, 0), (5, 130, 0)], [14.4, 14.2, 13], n=16), (0, 126, 0), (0, 1, 0)), (8, 113.6, 0), unit(A(.2, -1, 0))), km, 'head', k=.8, zone='mask')
    s.clips['idle'] = (3.6, {'head': lambda t: (S2(3, .2)(t), S2(6)(t), -6 + S2(4, .4)(t)), 'body@': lambda t: (0, S2(.9)(t), 0), 'body': lambda t: (0, 0, S2(1.6)(t)), 'aL': lambda t: (0, 0, S2(2, .1)(t)), 'aR': lambda t: (0, 0, S2(2, .3)(t))})
    lunge(s, .9, 8, {'body': ((0, 0, 6), (0, 0, -16)), 'head': ((0, 0, 6), (0, 0, -14)), 'aR': ((0, 0, 20), (0, 0, -40))}); return s
