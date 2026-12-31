# وحوش مستنقع الصدى (الفصل الحادي عشر): المغنّية الخرساء، تمساح الطين، ناقوس الماء
from kit import *
from bosses import scaled
from regionals import lunge
ALL = {}
def mon(f): ALL[f.__name__] = f; return f

@mon
def diva():
    "a tall drowned singer: a dress of water-lily petals and mist, a crest of reed pipes, eyes shut and weeping light, and no mouth"
    s = Sculpt(); s.zone('', tris=9000, h=1.15, size=1024, ao=.75); s.zone('skin', tris=5500, h=.8, size=512, ao=.6); s.zone('trim', tris=8000, h=.8, size=512, ao=.6); s.zone('glow', tris=3500, h=.7, size=256, ao=.1, light=.3); s.zone('eye', tris=300, h=.35, size=64, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('skirt', (0, 70, 0), 'root'); s.bone('hem', (0, 34, 0), 'skirt'); s.bone('body', (0, 74, 0), 'root'); s.bone('head', (2, 122, 0), 'body'); s.bone('hair', (-6, 136, 0), 'head'); s.bone('hair2', (-24, 104, 0), 'hair')
    for z, n in ((1, 'L'), (-1, 'R')): s.bone('arm' + n, (0, 111, 15 * z), 'body')
    s.bone('foreL', (12, 92, 31), 'armL'); s.bone('foreR', (8, 128, -38), 'armR')
    D0, D1, D2, SK, SH, GL_ = '#1f4a5c', '#3f8f98', '#a8e0cf', '#cfe6e2', '#7fa9b4', '#ffe9a8'
    silk = lambda P, u, v, n: mixc(mixc(D0, D1, sm(-.3, .9, n[:, 1] * .7 + n[:, 0] * .5)), D2, .55 * sm(.75, .95, np.sin(np.arctan2(P[:, 2], P[:, 0]) * 24 + P[:, 1] * .06)) * sm(70, 20, P[:, 1]))
    # the dress: a narrow waist opening into three rows of petals, thinning to mist at the hem
    s.add(tube([(0, 76, 0), (0, 56, 0), (-1, 30, 0), (-2, 12, 0)], [10, 14, 20, 15]), silk, [('skirt', 0), ('skirt', .4), ('hem', 1)], k=3)
    for r, (y, R, L, w, k) in enumerate([(66, 9, 30, 6.4, 9), (50, 15, 32, 8, 11), (32, 19, 30, 8.6, 13)]):
        for i in range(k):
            a = (i + .5 * (r % 2)) / k * 2 * np.pi; c, q = np.cos(a), np.sin(a); ln = L * (1 + .12 * (i % 2)); b = 'skirt' if r < 2 else 'hem'
            s.add(tube([(c * R * .7, y + 6, q * R * .7), (c * (R + 8), y - ln * .35, q * (R + 8)), (c * (R + 15), y - ln * .78, q * (R + 15)), (c * (R + 21), y - ln, q * (R + 21))], [w * .5, w, w * .8, .5], n=14, flat=((c, .35, q), .3)),
                  lambda P, u, v, n, r=r: mixc(mixc(mixc(D0, D1, .25 + r * .28), D2, sm(.45, 1, u) * .8), '#f3fff6', .8 * sm(.93, 1, u) + .25 * sm(.2, .05, np.abs(v % 1 - .5)) * sm(.1, .6, u)), b, k=1.6, kc=.5)
    for i in range(9): a = i / 9 * 2 * np.pi + .3; c, q = np.cos(a), np.sin(a); s.add(tube([(c * 12, 18, q * 12), (c * 20, 8, q * 20), (c * (22 + i % 3 * 5), 1.4, q * (24 + i % 2 * 5))], [7, 5, .8], n=10), lambda P, u, v, n: mixc(D1, '#dffbf0', sm(.2, 1, u)), 'hem', k=5)
    # body, neck, arms
    skin = lambda P, u, v, n: mixc(SH, SK, sm(-.6, .7, n[:, 1] * .5 + n[:, 0] * .7))
    s.add(ell((0, 84, 0), (8.6, 14, 10)), silk, 'body', k=4); s.add(ell((2, 99, 0), (9.6, 12, 13)), silk, 'body', k=5); s.add(ell((5.5, 97, 0), (7, 6.4, 10)), silk, 'body', k=3)
    s.add(tube([(0, 106, -13), (1, 110, 0), (0, 106, 13)], [5.6, 7.2, 5.6]), silk, 'body', k=3); s.add(tube([(0, 106, 0), (1, 116, 0), (2.6, 126, 0)], [6, 4.4, 4.6]), skin, [('body', 0), ('body', .4), ('head', 1)], k=3, zone='skin')
    AR = {'L': [(0, 109, 14), (6, 99, 25), (12, 92, 31), (25, 95, 33), (34, 101, 31)], 'R': [(0, 109, -14), (1, 116, -28), (8, 128, -38), (18, 141, -40), (24, 152, -36)]}
    for n, p in AR.items():
        z = 1 if n == 'L' else -1; s.add(tube(p[:3], [5.2, 4.6, 4]), silk, 'arm' + n, k=2.4); s.add(tube(p[2:], [3.5, 3.4, 2.4]), skin, 'fore' + n, k=2, zone='skin')
        h = A(*p[4]); d = unit(h - A(*p[3])); sd = unit(np.cross(d, A(1, .2, 0) if n == 'R' else A(0, 1, 0))); s.add(ell(h + d * 3, (3.4, 3.2, 3.4)), skin, 'fore' + n, k=1.6, zone='skin')
        for i in range(4): f = (i - 1.5); a = h + d * 5 + sd * f * 1.7; e = unit(d + sd * f * .28); s.add(tube([a, a + e * 6, a + e * 11 + A(1.4, -1.6, 0)], [1.35, 1.1, .35], n=8), skin, 'fore' + n, k=.6, zone='skin')
        e = unit(d * .5 - sd * 1.0); s.add(tube([h + d * 2, h + d * 3 + e * 5, h + d * 7 + e * 7], [1.5, 1.2, .4], n=8), skin, 'fore' + n, k=.7, zone='skin')
        for t in (.25, .5, .75): c = A(*p[2]) * (1 - t) + A(*p[3]) * t; s.add(ring(c, 4.2, .8, A(*p[3]) - A(*p[2])), GL_, 'fore' + n, k=.3, zone='trim')
        # sleeves of hanging mist from the elbow
        for i in range(5): c = A(*p[2]) * (1 - i / 5) + A(*p[3]) * i / 5; s.add(tube([c, c + A(-5, -15, 2 * z), c + A(-9 - i, -30 + i * 2, 4 * z), c + A(-9, -40 + i * 4, 6 * z)], [3.6, 4.4, 3.4, .3], n=12, flat=((0, 0, 1), .35)), lambda P, u, v, nn: mixc(D1, '#dffbf0', sm(.2, 1, u)), 'fore' + n, k=2)
        s.add(tube([(1, 113, 8 * z), (0, 113, 15 * z), (-2, 109, 21 * z)], [2.6, 5, 3]), lambda P, u, v, nn: mixc(D0, D2, sm(-.2, .9, nn[:, 1])), 'arm' + n, k=2)
    # the head: a smooth mask, closed eyes with tears of light, a sealed seam where a mouth should be
    s.add(ell((4, 135, 0), (9.6, 12.4, 9.4)), skin, 'head', k=2, zone='skin'); s.add(ell((8, 130, 0), (5.6, 7.4, 6.2)), skin, 'head', k=3, zone='skin'); s.add(tube([(12.6, 138, 0), (14.6, 133.6, 0), (13.4, 132, 0)], [1.2, 1.5, 1.2]), skin, 'head', k=1.6, zone='skin')
    for z in (1, -1):
        s.add(ell((11.6, 136.6, 4.2 * z), (2.8, 2, 2.8)), SH, 'head', k=1.6, op='-', zone='skin'); s.add(ell((10.6, 136, 4.2 * z), (2.8, 2.3, 2.9)), '#b4d2d2', 'head', k=.6, zone='skin')
        s.add(tube([(13.2, 135.4, 2.2 * z), (13.4, 134.6, 4.4 * z), (11.4, 135.2, 7 * z)], [.55, .75, .4], n=10), '#13303c', 'head', k=.2, kc=.2, zone='skin')
        s.add(tube([(13.4, 134.2, 4.4 * z), (13.2, 129, 4.8 * z), (11.6, 123.6, 4.6 * z)], [.45, .6, .95], n=12), '#ffe27a', 'head', k=.2, kc=.2, zone='eye')
        s.add(tube([(13.4, 140, 2.4 * z), (12.4, 141.2, 5.4 * z), (9.6, 140, 8 * z)], [.5, .8, .3], n=8), '#2c5866', 'head', k=.3, kc=.2, zone='skin')
    # hair like weed, falling behind
    hr = lambda P, u, v, n: mixc(mixc('#123340', '#2f7076', sm(-.4, .9, n[:, 1] + .5 * np.sin(v * 12))), '#7fd8b8', .7 * sm(.7, 1, u))
    s.add(ell((0, 138, 0), (11, 12, 11.4)), hr, 'head', k=2); s.add(cut(ell((4, 135, 0), (11.4, 14, 11)), (5, 135, 0), (1, 0, 0)), hr, 'head', k=2)
    for i in range(13):
        a = np.radians(70 + i / 12 * 220); c, q = np.cos(a), np.sin(a); L = 1 + .16 * (i % 3)
        s.add(tube([(c * 8, 144, q * 8), (c * 14 - 3, 130, q * 14), (c * 17 - 8, 104 / L + 8, q * 18), (c * 22 - 14, 76 / L, q * 23), (c * 22 - 20, 58 / L, q * 27)], [4, 4.4, 4, 3, .4], n=20), hr, [('head', 0), ('hair', .3), ('hair2', .65), ('hair2', 1)], k=1.8)
    # the crest: a fan of reed pipes, each capped with a light; a gold band
    gold = lambda P, u, v, n: mixc('#9a7a34', '#fff0b8', sm(-.4, .95, n[:, 1] * .7 + n[:, 0] * .5))
    s.add(ring((2, 143.5, 0), 10.4, 1.5, (-.25, 1, 0), (.8, 1.4)), gold, 'head', k=.6, zone='trim')
    for i in range(11):
        t = (i - 5) / 5; an = t * 1.32; L = 40 - abs(t) * 15; p = A(-1, 146 - abs(t) * 6, t * 9); d = A(-.22, np.cos(an), np.sin(an)); e = p + d * L
        s.add(tube([p, p + d * L * .5, e], [1.7, 2, 2.3], n=10), lambda P, u, v, n: mixc(mixc('#5d7a3e', '#d9d48a', u), '#3c4a24', .8 * sm(.93, 1, np.cos(u * 25))), 'head', k=.5, kc=.3, zone='trim'); s.add(ell(e + d * 2.4, (2.6, 2.6, 2.6)), GL_, 'head', k=.3, kc=.2, zone='glow')
        if i < 10: a2 = ((i + .5) - 5) / 5 * 1.32; d2 = A(-.22, np.cos(a2), np.sin(a2)); p2 = A(-1.6, 146, ((i + .5) - 5) / 5 * 9); s.add(tube([p2, p2 + d2 * 14, p2 + d2 * 25], [2, 3.6, .4], n=8, flat=((1, .2, 0), .3)), lambda P, u, v, n: mixc(D0, D2, u), 'head', k=.5, kc=.3, zone='trim')
    # the stolen voices: a knot of light bound round her throat, and small ones drifting
    for i in range(9): a = i / 9 * 2 * np.pi; s.add(ell((1.6 + np.cos(a) * 6.4, 114.6 - np.cos(a) * 1.6, np.sin(a) * 6.6), (2, 2.2, 2)), lambda P, u, v, n: mixc('#ffc85a', '#fffbe0', sm(-.2, .8, n[:, 1])), 'body', k=.3, zone='glow')
    s.add(ell((9, 109, 0), (3.2, 4, 3.4)), '#fff2b8', 'body', k=.3, zone='glow')
    for i in range(8): a = i / 8 * 2 * np.pi + .4; s.add(ell((np.cos(a) * 34, 26 + 12 * np.sin(i * 2.1), np.sin(a) * 36), (2.4, 2.4, 2.4)), '#fff2b8', 'hem', k=.2, zone='glow')
    s.clips['idle'] = (4.2, {'root@': lambda t: (0, S2(2.4)(t) + 2.4, 0), 'body': lambda t: (S2(1.6, .2)(t), S2(3)(t), S2(1.6, .1)(t)), 'head': lambda t: (S2(4, .3)(t), S2(4, .1)(t), -5 + S2(3, .4)(t)), 'hair': lambda t: (S2(2, .4)(t), 0, S2(3, .2)(t)), 'hair2': lambda t: (S2(3, .6)(t), 0, S2(6, .4)(t)), 'skirt': lambda t: (S2(2, .3)(t), 0, S2(2, .6)(t)), 'hem': lambda t: (S2(4, .55)(t), S2(6)(t), S2(4, .8)(t)), 'armL': lambda t: (S2(4, .2)(t), 0, S2(5)(t)), 'foreL': lambda t: (0, S2(8, .1)(t), S2(8, .2)(t)), 'armR': lambda t: (S2(5, .5)(t), 0, S2(3, .4)(t)), 'foreR': lambda t: (S2(8, .6)(t), 0, S2(5, .7)(t))})
    up = lambda t: sm(0, .36, t) - sm(.42, .58, t); dn = lambda t: sm(.40, .58, t) - sm(.78, 1, t)
    s.clips['attack'] = (1.0, {'root@': lambda t: (0, 8 * up(t), 0), 'body': lambda t: (0, 0, 9 * up(t) - 13 * dn(t)), 'head': lambda t: (0, 0, 20 * up(t) - 16 * dn(t)), 'armL': lambda t: (-20 * up(t), 0, 42 * up(t) + 10 * dn(t)), 'armR': lambda t: (14 * up(t), 0, 12 * up(t) - 60 * dn(t)), 'foreR': lambda t: (0, 0, 10 * up(t) - 30 * dn(t)), 'hair': lambda t: (0, 0, -10 * up(t) + 12 * dn(t)), 'hair2': lambda t: (0, 0, -16 * up(t) + 22 * dn(t)), 'hem': lambda t: (0, 24 * up(t) - 24 * dn(t), 0)})
    return s

@mon
def gator():
    "a mud crocodile: low and long, a crust of dried mud and moss along the back, a wide toothed jaw"
    s = Sculpt(); s.zone('', tris=12500, h=.8, size=1024, ao=.85); s.zone('eye', tris=300, h=.3, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 16, 0), 'root'); s.bone('head', (20, 18, 0), 'body'); s.bone('jaw', (24, 14, 0), 'head'); s.bone('tail', (-24, 15, 0), 'body'); s.bone('tail2', (-44, 11, 0), 'tail')
    B, L, D, Y, M = '#6f7a48', '#a9ad72', '#343c22', '#e2d9a4', '#8a6a42'
    def sk(P, u, v, n):
        e, i = cells(P[:, 0] / 4.2, P[:, 2] / 4.2 + P[:, 1] / 6); C = mixc(mixc(D, B, .45 + .5 * sm(0, .9, n[:, 1])), L, .5 * sm(.32, .1, e)); C = C * (1 - .42 * sm(.4, .58, e))[:, None]
        C = mixc(C, M, .75 * sm(.52, .62, fbm(P, 9)) * sm(.1, .7, n[:, 1])); return mixc(C, Y, sm(.05, -.5, n[:, 1]))
    s.add(tube([(-26, 15, 0), (-8, 17, 0), (12, 18, 0), (22, 18.6, 0)], [11, 14.5, 14, 10.5], n=18, flat=((0, 1, 0), .78)), sk, 'body', k=4)
    s.add(tube([(-22, 15, 0), (-40, 12, 2), (-58, 9, 8), (-74, 9, 9), (-88, 13, 2)], [11, 8, 5.6, 3.6, .8], n=26), sk, [('body', 0), ('tail', .3), ('tail2', .7), ('tail2', 1)], k=4)
    # head and jaws
    s.add(ell((26, 21, 0), (12, 8.4, 11)), sk, 'head', k=4); s.add(tube([(28, 20.5, 0), (42, 19.4, 0), (55, 19.6, 0)], [8.4, 6.6, 5.4], n=14, flat=((0, 1, 0), .62)), sk, 'head', k=3); s.add(ell((56, 21.4, 0), (4.4, 3, 5)), sk, 'head', k=2)
    s.add(tube([(24, 12.6, 0), (40, 9.4, 0), (54, 9.2, 0)], [8, 6, 4.6], n=14, flat=((0, 1, 0), .5)), lambda P, u, v, n: mixc(mixc(B, Y, .55), '#a8463f', sm(.3, .8, n[:, 1])), 'jaw', k=1.2, kc=.6)
    s.add(tube([(30, 15.4, 0), (54, 16, 0)], [4.6, 3.6], flat=((0, 1, 0), .35)), '#8e3834', 'head', k=.6)
    for z in (1, -1):
        s.add(ell((58, 23.4, 2.3 * z), (1.1, 1.1, 1)), D, 'head', k=.5, op='-')
        for i in range(9): x = 33 + i * 2.8; w = (6.2 - (x - 33) * .055) * z; L_ = 4.6 - (i % 2) * 1.5; s.add(tube([(x, 16.8, w), (x + .5, 16.8 - L_, w * 1.03)], [1.25, .15], n=5), '#fbf3da', 'head', k=.3, kc=.2)
        for i in range(8): x = 34.4 + i * 2.7; w = (5.4 - (x - 33) * .055) * z; s.add(tube([(x, 10.4, w), (x + .3, 10.4 + 3.8 - (i % 2), w * 1.03)], [1.15, .15], n=5), '#fbf3da', 'jaw', k=.3, kc=.2)
        s.add(ell((27, 27, 6 * z), (6, 5, 4.8)), sk, 'head', k=2); eyeball(s, (29.6, 28, 7 * z), 3.9, (.75, .1, .62 * z), iris='#ffc02e', pup=.34, iri=.9, slit=.8, white='#ffc02e', lid=.3, lidc=B, tilt=22 * z)
        for x, nn, zz in ((13, 'f', 13), (-17, 'b', 13)):
            b = nn + ('L' if z > 0 else 'R'); s.bone(b, (x, 14, zz * z), 'body'); s.add(tube([(x, 14, 9 * z), (x + 1, 13, 18 * z), (x - 2, 7, 22 * z), (x + 2, 2.6, 23 * z)], [6.4, 5.6, 4.2, 3.6], n=14), sk, b, k=3)
            for i in (-1, 0, 1, 2): d = rot(0, -(i * 26 - 10 + 14 * z), 0) @ A(1, 0, 0); p = A(x + 2, 2.2, 23 * z); s.add(tube([p, p + d * 5.4, p + d * 8.4 + A(0, -1.2, 0)], [2.2, 1.6, .25], n=7), lambda P, u, v, n: mixc(B, '#f0e4bc', sm(.6, .75, u)), b, k=.9)
    # ridges down the back and tail, moss and two marsh flowers
    n0 = len(s.p)
    for z, h0 in ((0, 5.6), (5.4, 4.2), (-5.4, 4.2), (10, 3), (-10, 3)):
        for i in range(12 if z == 0 else 9):
            x = 17 - i * 5; y = s.snap([(x, 30, z)], it=9, upto=n0)[0][0]
            s.add(tube([y, y + A(-1.6, h0, 0), y + A(-4, h0 * 1.25, 0)], [2.7, 1.9, .3], n=7, flat=((0, 0, 1), .55)), lambda P, u, v, n: mixc(D, L, sm(.1, .9, u)), 'body' if x > -24 else 'tail', k=1.2, kc=.5)
    C = spline([(-40, 12, 2), (-58, 9, 8), (-74, 9, 9), (-88, 13, 2)], 11)
    for i, c in enumerate(C[:-1]): r = 8.4 - i * .72; s.add(tube([c + A(0, r * .6, 0), c + A(-2, r + 3.4, 0), c + A(-5, r + 4.4, 0)], [2.2, 1.6, .25], n=7, flat=((0, 0, 1), .5)), lambda P, u, v, n: mixc(D, L, sm(.1, .9, u)), 'tail' if i < 3 else 'tail2', k=1, kc=.5)
    for x, z, r in ((-4, 9, 5.5), (8, -10, 5), (-16, -8, 5.6), (-22, 7, 4.4)):
        p, n = s.snap([(x, 32, z)], it=9, upto=n0); s.add(ell(p[0], (r, 1.8, r * .85)), lambda P, u, v, n: mixc('#4f7a34', '#a8c860', sm(.45, .7, fbm(P, 2.4))), 'body', k=1.2, kc=.6)
    for x, z in ((-4, 9), (8, -10)):
        p = s.snap([(x, 34, z)], it=9, upto=n0)[0][0] + A(0, 1.2, 0)
        for i in range(6): a = i / 6 * 2 * np.pi; s.add(tube([p, p + A(np.cos(a) * 2.6, 2.4, np.sin(a) * 2.6), p + A(np.cos(a) * 4.4, 3, np.sin(a) * 4.4)], [.8, 1.6, .3], n=6, flat=((0, 1, 0), .5)), lambda P, u, v, n: mixc('#f7a8c4', '#fff0f4', u), 'body', k=.3, kc=.2)
        s.add(ell(p + A(0, 2, 0), (1.3, 1.3, 1.3)), '#ffd75a', 'body', k=.3, kc=.2)
    s.clips['idle'] = (2.6, {'body': lambda t: (S2(1.2)(t), 0, S2(1, .2)(t)), 'head': lambda t: (0, S2(6, .2)(t), S2(2.4, .4)(t)), 'jaw': lambda t: (0, 0, -7 + S2(6, .3)(t)), 'tail': lambda t: (0, S2(10)(t), 0), 'tail2': lambda t: (0, S2(16, -.2)(t), 0)})
    lunge(s, .75, 7, {'head': ((0, 0, 24), (0, 0, -16)), 'jaw': ((0, 0, -32), (0, 0, 4)), 'tail': ((0, 26, 0), (0, -20, 0)), 'tail2': ((0, 24, 0), (0, -26, 0))}); return s

@mon
def bell():
    "a water bell: a ringing jellyfish, a small light for a clapper and long ribbons below"
    s = Sculpt(); s.zone('', tris=6500, h=.75, size=1024, ao=.35, light=.8); s.zone('trim', tris=5000, h=.7, size=512, ao=.4); s.zone('glow', tris=900, h=.6, size=128, ao=0, light=.3); s.zone('eye', tris=400, h=.35, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 58, 0), 'root'); s.bone('clap', (0, 54, 0), 'body')
    for i in range(6): s.bone(f't{i}', (0, 42, 0), 'body'); s.bone(f'u{i}', (0, 22, 0), f't{i}')
    B, L, D, W = '#3f7fb8', '#a4e2f2', '#234a7c', '#f0fdff'
    def cap(P, u, v, n):
        a = np.arctan2(P[:, 2], P[:, 0]); C = mixc(mixc(D, B, sm(38, 58, P[:, 1])), L, sm(.25, 1, n[:, 1]) * .75); C = mixc(C, W, .55 * sm(.8, .97, np.cos(a * 12)) * sm(74, 48, P[:, 1])); C = mixc(C, W, .6 * sm(.62, .7, fbm(P, 5)) * sm(.2, .8, n[:, 1])); return mixc(C, '#d8f7ff', sm(-.25, -.7, n[:, 1]))
    s.add(cut(ell((0, 54, 0), (23, 27, 23)), (0, 47, 0), (0, -1, 0)), cap, 'body', k=2)
    s.add(cut(tube([(0, 52, 0), (0, 40, 0)], [23, 28]), (0, 41, 0), (0, -1, 0)), cap, 'body', k=3); s.add(ell((0, 38, 0), (21, 11, 21)), '#17365c', 'body', k=1.6, op='-')
    gold = lambda P, u, v, n: mixc('#8a6a34', '#ffeeb0', sm(-.4, .95, n[:, 1] * .7 + n[:, 0] * .5))
    s.add(ring((0, 41.6, 0), 27.6, 1.9, sq=(1, 1.3)), gold, 'body', k=.8, zone='trim'); s.add(ring((0, 63, 0), 21.8, 1.1, sq=(1, 1.2)), gold, 'body', k=.5, zone='trim'); s.add(ring((0, 86, 0), 5, 1.6, (0, 0, 1)), gold, 'body', zone='trim'); s.add(ell((0, 80, 0), (6, 3, 6)), gold, 'body', k=1.2, zone='trim')
    s.add(tube([(0, 52, 0), (0, 36, 0)], [1.4, 1.2]), gold, 'clap', zone='trim'); s.add(ell((0, 33, 0), (5.2, 6, 5.2)), lambda P, u, v, n: mixc('#ffc24a', '#fffbe2', sm(-.3, .8, n[:, 1])), 'clap', zone='glow')
    for z in (1, -1): eyeball(s, (21.6, 53.4, 7.6 * z), 4.6, (1, .02, .3 * z), iris='#2e6fd0', bone='body', pup=.5, iri=.86, lid=.24, lidc=B, tilt=12 * z)
    for i in range(6):
        a = (i + .5) / 6 * 2 * np.pi; c, q = np.cos(a), np.sin(a); w = 1 if i % 2 else -1
        s.add(tube([(c * 22, 43, q * 22), (c * 24 + q * 3 * w, 30, q * 24 - c * 3 * w), (c * 20 - q * 3 * w, 17, q * 20 + c * 3 * w), (c * 24, 3, q * 24)], [2.8, 3.6, 3, .4], n=18, flat=((c, 0, q), .4)), lambda P, u, v, n: mixc(mixc(B, L, sm(0, .8, u)), W, .6 * sm(.8, .95, np.cos(u * 34))), [(f't{i}', 0), (f't{i}', .35), (f'u{i}', .7), (f'u{i}', 1)], k=.8)
        c, q = np.cos(a + .5), np.sin(a + .5); s.add(tube([(c * 12, 46, q * 12), (c * 14, 30, q * 14), (c * 11, 16, q * 11), (c * 13, 8, q * 13)], [1.5, 1.6, 1.4, .3], n=14), L, [(f't{i}', 0), (f't{i}', .35), (f'u{i}', .7), (f'u{i}', 1)], k=.6)
    C = {'root@': lambda t: (0, 5 + S2(4)(t), 0), 'body': lambda t: (S2(5, .1)(t), S2(6)(t), S2(4, .35)(t)), 'clap': lambda t: (S2(-15, .2)(t), 0, S2(12, .45)(t))}
    for i in range(6): C[f't{i}'] = lambda t, i=i: (S2(9, i / 6)(t), 0, S2(9, i / 6 + .25)(t)); C[f'u{i}'] = lambda t, i=i: (S2(15, i / 6 - .2)(t), 0, S2(15, i / 6 + .05)(t))
    s.clips['idle'] = (2.6, C); lunge(s, .75, 24, {'clap': ((0, 0, -40), (0, 0, 40)), **{f't{i}': ((0, 0, -20), (0, 0, 26)) for i in range(6)}}); return s
