# وحوش سوق الأحلام (الفصل الثالث عشر): تاجر الذكريات، والحصان الخشبي، وسمكة الفانوس
from kit import *
from regionals import lunge
ALL = {}
def mon(f): ALL[f.__name__] = f; return f

@mon
def hoarder():
    "the merchant of memories: a stooped giant in layered patched robes, a wide striped turban, a smiling brass mask, brass scales in one hand and a sack of stolen glowing jars twice his size on his back"
    s = Sculpt(); s.zone('', tris=11000, h=1.05, size=1024, ao=.7); s.zone('trim', tris=6500, h=.75, size=512, ao=.5); s.zone('glow', tris=3000, h=.8, size=256, ao=.1, light=.3); s.zone('eye', tris=300, h=.35, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 58, 0), 'root'); s.bone('head', (20, 96, 0), 'body'); s.bone('sack', (-16, 78, 0), 'body')
    for z, n in ((1, 'L'), (-1, 'R')): s.bone('arm' + n, (8, 86, 20 * z), 'body'); s.bone('fore' + n, (20, 66, 34 * z), 'arm' + n)
    s.bone('scale', (46, 74, -33), 'foreR')
    R0, R1, R2 = '#3a1c4a', '#7a3a7e', '#d88ab0'
    def robe(P, u, v, n):
        C = mixc(mixc(R0, R1, sm(-.5, .6, n[:, 1] * .4 + n[:, 0] * .6)), R2, .45 * sm(.5, 1, n[:, 0] * .5 + n[:, 1] * .7)); b = np.sin(P[:, 1] * .42 + 1.2 * np.sin(np.arctan2(P[:, 2], P[:, 0]) * 5)); return mixc(C, '#f0b84a', .75 * sm(.9, .97, b) * sm(44, 30, P[:, 1]))
    s.add(tube([(2, 84, 0), (2, 62, 0), (0, 40, 0), (-2, 28, 0), (-2, 20, 0)], [21, 26, 30, 31, 15], n=22, flat=((1, 0, 0), .86)), robe, 'body', k=5)
    for i in range(11): a = i / 11 * 2 * np.pi; c, q = np.cos(a), np.sin(a); s.add(tube([(c * 23, 50, q * 26), (c * 28, 26, q * 32), (c * 33 - 2, 3, q * 37)], [2, 4, 5.4], n=12), robe, 'body', k=4)
    s.add(tube([(0, 80, -20), (6, 92, 0), (0, 80, 20)], [13, 15, 13]), robe, 'body', k=6)
    sash = lambda P, u, v, n: mixc(mixc('#8a5a1e', '#f0c86a', sm(-.3, .9, n[:, 1] + .3 * n[:, 0])), '#2f7f8a', .9 * sm(.2, .3, np.sin(u * 70)))
    s.add(ring((1, 56, 0), 28, 4.4, (0, 1, 0), (1, 1.12)), sash, 'body', k=.8, zone='trim'); s.add(tube([(28, 56, 8), (34, 42, 10), (35, 26, 12)], [4, 5, 5.4], n=14, flat=((1, 0, 0), .4)), sash, 'body', k=.8, zone='trim')
    # patches
    for y, a, c0 in ((34, .5, '#2f7f8a'), (22, -.7, '#c84a3a'), (40, -1.0, '#e2a43a'), (16, .1, '#4a8a5a')): c, q = np.cos(a), np.sin(a); s.add(ell((c * (29 - (y - 16) * .1), y, q * (34 - (y - 16) * .12)), (4, 5, 5)), c0, 'body', k=2, zone='trim')
    # arms: long, with wide sleeves and thin ringed fingers
    sk = lambda P, u, v, n: mixc('#4a5a7a', '#a8bcd8', sm(-.4, .9, n[:, 1] * .6 + n[:, 0] * .5))
    for z, n in ((1, 'L'), (-1, 'R')):
        s.add(tube([(6, 84, 19 * z), (14, 72, 30 * z), (21, 65, 34 * z)], [10, 9.6, 10]), robe, 'arm' + n, k=4); s.add(tube([(20, 66, 34 * z), (30, 66, 34 * z), (37, 70, 33 * z)], [9.6, 11, 12.6]), robe, 'fore' + n, k=3); s.add(ring((38, 70.4, 33 * z), 11.6, 1.7, (1, .5, 0)), sash, 'fore' + n, k=.6, zone='trim')
        s.add(tube([(36, 70, 33 * z), (46, 75, 33 * z)], [4, 3.6]), sk, 'fore' + n, k=1.4); s.add(ell((49, 77, 33 * z), (4.4, 3.4, 4.6)), sk, 'fore' + n, k=1.6)
        for i in range(4):
            f = i - 1.5; a = A(51, 77.6, 33 * z + f * 2.4); s.add(tube([a, a + A(6, 3.5 if n == 'L' else -1, f * 1.4), a + (A(11, 2, f * 2) if n == 'L' else A(4, -6, f * .6))], [1.6, 1.5, .4], n=9), sk, 'fore' + n, k=.8)
            if i in (1, 2): s.add(ring(a + A(2.4, 1.2 if n == 'L' else 0, f * .5), 1.8, .8, (1, .4, 0)), '#ffd86a', 'fore' + n, k=.3, zone='trim')
    # the scales
    br = lambda P, u, v, n: mixc('#6a4014', '#ffe08a', sm(-.35, .9, n[:, 1] * .7 + n[:, 0] * .5))
    s.add(tube([(53, 78, -33), (53, 66, -33)], [1.4, 1.4]), br, 'scale', k=.4, zone='trim'); s.add(tube([(53, 66, -53), (53, 68, -33), (53, 66, -13)], [1.2, 2, 1.2], n=14), br, 'scale', k=.6, zone='trim')
    for z in (-53, -13):
        for a in (0, 2.1, 4.2): s.add(tube([(53, 66, z), (53 + 8 * np.cos(a), 48, z + 8 * np.sin(a))], [.7, .7], n=6), br, 'scale', k=.2, kc=.2, zone='trim')
        s.add(cut(ell((53, 48, z), (10, 6, 10)), (0, 48.6, 0), (0, 1, 0)), br, 'scale', k=.4, zone='trim')
    s.add(ell((53, 50.5, -53), (4.6, 4.6, 4.6)), '#8fe0ff', 'scale', k=.3, zone='glow'); s.add(ell((53, 50.4, -13), (3, 2, 3)), '#ffcf5a', 'scale', k=.3, zone='trim')
    # head: a brass mask that never stops smiling
    s.add(tube([(8, 88, 0), (19, 97, 0)], [10, 9]), robe, 'head', k=3); s.add(ell((22, 103, 0), (12, 13, 12.4)), R0, 'head', k=2)
    def mask(P, u, v, n): return mixc(mixc('#8a5a24', '#ffe6a0', sm(-.3, .9, n[:, 1] * .5 + n[:, 0] * .6)), '#e0705a', .6 * np.exp(-(((P[:, 1] - 99) / 3) ** 2 + ((np.abs(P[:, 2]) - 7.6) / 3) ** 2)))
    s.add(ell((26, 102, 0), (10, 12.6, 11.4)), mask, 'head', k=.8, zone='trim'); s.add(tube([(35, 105, 0), (39.4, 100, 0), (35, 97.4, 0)], [1.6, 2.8, 1.6], n=12), mask, 'head', k=1.4, zone='trim')
    s.add(tube([(31.6, 98.4, 9), (33.2, 94.6, 5.4), (34, 93.2, 0), (33.2, 94.6, -5.4), (31.6, 98.4, -9)], [.9, 1.7, 2, 1.7, .9], n=20), '#2a1016', 'head', k=.5, op='-', zone='trim')
    for z in (1, -1):
        s.add(tube([(35.6, 105, 2.8 * z), (34.6, 107.8, 5.4 * z), (32, 105, 8.6 * z)], [.7, 1.7, .6], n=12), '#2a1016', 'head', k=.4, op='-', zone='trim'); s.add(ell((34, 106, 5.4 * z), (1.6, 1.3, 1.8)), '#8ff0ff', 'head', k=.2, zone='eye')
        s.add(tube([(34.4, 98.6, 9.4 * z), (32, 100.6, 11 * z), (30.4, 99, 11.4 * z)], [.4, 1, .3], n=8), mask, 'head', k=.6, zone='trim'); s.add(ring((21, 95, 13.4 * z), 2.8, .8, (0, 0, 1)), br, 'head', k=.2, zone='trim')
    tb = lambda P, u, v, n: mixc(mixc('#1f5a6a', '#5ac0c0', sm(-.3, .9, n[:, 1] + .3 * n[:, 0])), '#f4e0b0', .95 * sm(.35, .45, np.sin(u * 46)))
    for i, (y, r, w, tx, tz) in enumerate([(110, 13, 5, -.24, .12), (114.6, 14, 5.2, -.1, -.2), (119.4, 12.4, 5, -.3, .16), (123.6, 8.4, 4.8, -.1, -.1)]): s.add(ring((20, y, 0), r, w, (tx, 1, tz)), tb, 'head', k=1.4, zone='trim')
    s.add(ell((19, 121, 0), (10, 8, 10)), tb, 'head', k=1.6, zone='trim'); s.add(ell((33, 116, 0), (2.6, 4, 3.2)), '#ff7ac0', 'head', k=.4, zone='glow'); s.add(tube([(33, 119, 0), (35, 130, 1), (29, 141, 3)], [1, 3, .4], n=16, flat=((0, 0, 1), .5)), lambda P, u, v, n: mixc('#f4e0b0', '#e0584a', u), 'head', k=.6, zone='trim')
    # the sack
    def bag(P, u, v, n): C = mixc(mixc('#4a3020', '#a87a4a', sm(-.5, .6, n[:, 1])), '#e8c890', .5 * sm(.6, 1, n[:, 1])); return C * (1 - .2 * sm(.5, .62, np.abs(np.sin(np.arctan2(P[:, 2], P[:, 0] + 40) * 6 + P[:, 1] * .06))))[:, None]
    s.add(ell((-42, 84, 0), (34, 38, 38)), bag, 'sack', k=5); s.add(ell((-46, 60, 0), (28, 26, 33)), bag, 'sack', k=8); s.add(tube([(-30, 112, 0), (-20, 124, 0), (-12, 130, 0)], [14, 7, 11], n=14), bag, 'sack', k=5); s.add(ring((-20, 124, 0), 7.6, 1.6, (.7, .8, 0)), br, 'sack', k=.5, zone='trim')
    for z in (1, -1): s.add(tube([(-22, 112, 15 * z), (0, 101, 16 * z), (16, 82, 15 * z), (22, 66, 10 * z)], [2.4, 2.4, 2.4, 2], n=18, flat=((0, 0, 1), .8)), '#6a4426', 'body', k=.8, zone='trim')
    # jars spilling out and hung round it
    cs = ['#8fe0ff', '#ffb0d8', '#ffe08a', '#b8a0ff', '#a0f0b8']
    for i, (x, y, z, r) in enumerate([(-6, 137, 3, 6), (-16, 139, -8, 5), (-19, 138, 9, 5), (-30, 58, 38, 6.4), (-52, 74, 39, 6), (-30, 62, -38, 6), (-54, 78, -39, 6.4), (-76, 78, 8, 6.4), (-73, 54, -14, 6), (-72, 98, -10, 5.6)]):
        s.add(ell((x, y, z), (r, r * 1.1, r)), cs[i % 5], 'sack', k=.3, zone='glow'); s.add(tube([(x, y + r * .8, z), (x, y + r * 1.5, z)], [r * .5, r * .62], n=6), br, 'sack', k=.3, zone='trim')
        if i > 2: s.add(tube([(x, y + r * 1.4, z), (x * .96 - 2, y + r * 2.6, z * .93)], [.6, .6], n=5), '#6a4426', 'sack', k=.3, zone='trim')
    s.clips['idle'] = (4.0, {'body': lambda t: (S2(1.4, .2)(t), S2(3)(t), S2(1.6, .1)(t)), 'head': lambda t: (S2(5, .3)(t), S2(9, .15)(t), S2(2, .4)(t)), 'sack': lambda t: (S2(2, .5)(t), 0, S2(2.4, .3)(t)), 'armL': lambda t: (S2(3, .2)(t), 0, S2(4, .1)(t)), 'foreL': lambda t: (0, S2(6, .3)(t), S2(7, .35)(t)), 'armR': lambda t: (0, 0, S2(3, .4)(t)), 'scale': lambda t: (S2(10, .1)(t), 0, S2(4)(t))})
    up = lambda t: sm(0, .36, t) - sm(.42, .58, t); dn = lambda t: sm(.40, .58, t) - sm(.78, 1, t)
    s.clips['attack'] = (1.1, {'root@': lambda t: (-8 * up(t) + 16 * dn(t), 0, 0), 'body': lambda t: (0, 24 * up(t) - 28 * dn(t), 7 * up(t) - 14 * dn(t)), 'armL': lambda t: (0, 0, 80 * up(t) - 20 * dn(t)), 'foreL': lambda t: (0, 0, 30 * up(t) - 24 * dn(t)), 'sack': lambda t: (0, 10 * up(t) - 14 * dn(t), 8 * up(t) - 12 * dn(t)), 'scale': lambda t: (26 * up(t) - 30 * dn(t), 0, 0)}); return s

@mon
def toyhorse():
    "a painted wooden horse on wheels that somebody loved and lost: chipped red and cream paint, a wool mane, a gold winding key turning in its side"
    s = Sculpt(); s.zone('', tris=9000, h=.75, size=1024, ao=.6); s.zone('trim', tris=6000, h=.65, size=512, ao=.45); s.zone('eye', tris=300, h=.3, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 34, 0), 'root'); s.bone('head', (18, 48, 0), 'body'); s.bone('key', (-4, 36, 12), 'body'); s.bone('tail', (-21, 42, 0), 'body')
    def wood(P, u, v, n):
        C = mixc('#8a4a24', '#f0c080', sm(-.6, .9, n[:, 1] * .7 + n[:, 0] * .3)); C = C * (1 - .13 * sm(.2, .9, np.sin(P[:, 1] * 2.2 + 2.4 * fbm(P * A(.3, 1, 1), 5))))[:, None]; return mixc(C, '#5a2c18', .8 * sm(.62, .7, fbm(P + 3, 4)))
    s.add(tube([(-18, 36, 0), (0, 35, 0), (17, 37, 0)], [12, 12.6, 12], n=16), wood, 'body', k=3); s.add(tube([(15, 40, 0), (23, 52, 0), (27, 63, 0)], [10, 7.6, 7], n=16), wood, 'head', k=4); s.add(tube([(27, 64, 0), (37, 58, 0), (43, 53, 0)], [7.6, 6, 5.6], n=14), wood, 'head', k=3)
    s.add(tube([(38, 51, 0), (48, 51, 0)], [.6, .6]), '#4a2014', 'head', k=.4, op='-')
    red = lambda P, u, v, n: mixc('#7a1e20', '#f06a50', sm(-.4, .9, n[:, 1] * .7 + n[:, 0] * .5)); gold = lambda P, u, v, n: mixc('#8a5a1e', '#ffe28a', sm(-.35, .9, n[:, 1] * .7 + n[:, 0] * .5)); teal = lambda P, u, v, n: mixc('#1f5a6a', '#6ad0c8', sm(-.4, .9, n[:, 1] + n[:, 0] * .3))
    s.add(cut(cut(tube([(-9, 36, 0), (9, 36, 0)], [14, 14], n=8), (-7, 0, 0), (-1, 0, 0)), (7, 0, 0), (1, 0, 0)), teal, 'body', k=.7, zone='trim'); s.add(ell((0, 48, 0), (9, 4, 8)), red, 'body', k=1.6, zone='trim'); s.add(tube([(-8, 50, 0), (-10, 54, 0)], [4, 2.4]), red, 'body', k=1.4, zone='trim')
    for x in (-7, 7): s.add(ring((x, 36, 0), 13.8, 1, (1, 0, 0)), gold, 'body', k=.4, zone='trim')
    s.add(ring((36, 58.6, 0), 6.6, 1.1, (1, -.6, 0)), red, 'head', k=.4, zone='trim'); s.add(ring((28, 62, 0), 8, 1.1, (.5, 1, 0)), red, 'head', k=.4, zone='trim')
    yarn = lambda P, u, v, n: mixc('#4a6ac0', '#c0d8ff', sm(-.5, .9, n[:, 1] + .5 * np.sin(u * 30)))
    for i in range(9):
        t = i / 8; p = A(30 - 15 * t, 71 - 23 * t, 0)
        for z in (1, -1): s.add(tube([p, p + A(-4, 1, 5 * z), p + A(-6, -8, 7.4 * z)], [2.6, 2.6, .7], n=9), yarn, 'head', k=.9, zone='trim')
    for i in range(6): a = (i - 2.5) * .22; s.add(tube([(-20, 43, 0), (-28, 45, 8 * a), (-35, 34, 20 * a), (-34, 21, 22 * a)], [2.4, 3, 2.7, .6], n=14), yarn, 'tail', k=1, zone='trim')
    s.add(box((0, 9.4, 0), (29, 2.4, 13), 1.4), red, 'root', k=.6, zone='trim')
    for z in (1, -1):
        s.add(tube([(28, 69, 4 * z), (27, 76, 5.6 * z), (25, 79, 6 * z)], [2.6, 2.4, .5], n=8), wood, 'head', k=1.2); s.add(ell((47, 55.4, 2.6 * z), (1, 1, 1)), '#4a2014', 'head', k=.4, op='-')
        eyeball(s, (33, 64, 5.6 * z), 3.3, (.5, .05, .86 * z), iris='#2a1c18', pup=.6, iri=.8, lid=.16, lidc='#8a4a24'); s.add(ell((37, 58, 5.6 * z), (2.6, 2, 1)), '#e88070', 'head', k=.6, zone='trim')
        for x in (14, -15): s.add(tube([(x, 32, 6 * z), (x + (4 if x > 0 else -4), 11, 9 * z)], [5.6, 4]), wood, 'body', k=2); s.add(ell((x + (4 if x > 0 else -4), 13, 9 * z), (5.4, 3.4, 4.8)), '#3a2018', 'body', k=.8)
        for x, nn in ((20, 'f'), (-20, 'b')):
            b = nn + ('L' if z > 0 else 'R'); s.bone(b, (x, 7.4, 16 * z), 'root'); s.add(ring((x, 7.4, 16 * z), 5.6, 1.9, (0, 0, 1)), teal, b, k=.5, zone='trim'); s.add(ell((x, 7.4, 16 * z), (2.2, 2.2, 2.6)), gold, b, k=.4, zone='trim')
            for i in range(5): a = i / 5 * 2 * np.pi; s.add(tube([(x, 7.4, 16 * z), (x + 5.4 * np.cos(a), 7.4 + 5.4 * np.sin(a), 16 * z)], [1, 1], n=5), gold, b, k=.3, zone='trim')
    # the winding key
    s.add(tube([(-4, 36, 12), (-4, 36, 24)], [1.4, 1.4]), gold, 'key', k=.4, zone='trim')
    for q in (1, -1): s.add(ring((-4 + 5.4 * q, 36, 25), 4.4, 1.5, (0, 0, 1)), gold, 'key', k=.8, zone='trim')
    s.clips['idle'] = (2.4, {'body': lambda t: (S2(2, .2)(t), 0, S2(2)(t)), 'head': lambda t: (0, S2(5, .2)(t), S2(6, .4)(t)), 'key': lambda t: (0, 0, 360 * t), 'tail': lambda t: (S2(12)(t), 0, 0)})
    lunge(s, .8, 16, {'body': ((0, 0, 18), (0, 0, -10)), 'head': ((0, 0, 14), (0, 0, -24)), 'tail': ((0, 0, -20), (0, 0, 16))}); return s

@mon
def lantfish():
    "a deep fish that swims through mist: midnight scales, veils for fins, too many teeth, and a warm lantern hung before its nose to call dreams in"
    s = Sculpt(); s.zone('', tris=9000, h=.75, size=1024, ao=.6); s.zone('fin', tris=4500, h=.6, size=512, ao=.2); s.zone('glow', tris=1400, h=.5, size=128, ao=0, light=.3); s.zone('eye', tris=300, h=.35, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 40, 0), 'root'); s.bone('head', (12, 44, 0), 'body'); s.bone('jaw', (12, 34, 0), 'body'); s.bone('mid', (-14, 41, 0), 'body'); s.bone('tail', (-28, 42, 0), 'mid'); s.bone('lamp', (16, 57, 0), 'body')
    def sc(P, u, v, n):
        C = mixc(mixc('#141a3e', '#2f5a9a', sm(-.2, .8, n[:, 1])), '#7ae0e0', .5 * sm(.6, 1, n[:, 1])); C = mixc(C, '#f0d8c8', sm(.1, -.7, n[:, 1]) * .8); return mixc(C, '#8ff0ff', .8 * sm(.86, .97, np.sin(P[:, 0] * .9) * np.sin(P[:, 1] * .9 + P[:, 2])))
    s.add(ell((2, 41, 0), (20, 17, 15)), sc, 'body', k=3); s.add(tube([(-8, 42, 0), (-20, 42, 0), (-32, 43, 0)], [13, 8, 3.6], n=18), sc, [('body', 0), ('mid', .5), ('tail', 1)], k=4)
    s.add(ell((13, 31, 0), (13, 6.4, 12)), sc, 'jaw', k=2); s.add(tube([(23, 37, 9), (27, 35, 0), (23, 37, -9)], [1.6, 2.6, 1.6], n=16), '#2a0c1c', 'body', k=1, op='-')
    for i in range(9): a = (i - 4) * .26; c, q = np.cos(a), np.sin(a); s.add(tube([(12 + 13 * c, 34, 12 * q), (12 + 14.6 * c, 40 + (i % 2) * 2, 12.6 * q)], [1.4, .2], n=6), '#fff4dc', 'jaw', k=.4); s.add(tube([(10 + 13 * c, 40, 11.4 * q + .8), (11 + 14.4 * c, 35.6, 12 * q + .8)], [1.2, .2], n=6), '#fff4dc', 'body', k=.4)
    for z in (1, -1): eyeball(s, (14, 48, 9.6 * z), 5, (.55, .1, .82 * z), iris='#ffc24a', pup=.42, iri=.9, lid=.24, lidc='#1f3a6a', tilt=8 * z); s.add(tube([(-2, 38, 13 * z), (3, 34, 15.6 * z)], [1, .5]), '#0c1028', 'body', k=.6, op='-')
    veil = lambda P, u, v, n: mixc(mixc('#5a3a9a', '#ff9ad0', u), '#fff0ff', .45 * sm(.6, .95, np.sin(v * 25)))
    for i in range(6):
        a = (i - 2.5) * .36; s.add(tube([(-30, 43, 0), (-42, 43 + 18 * a, 1.5 * (i % 2)), (-56, 41 + 36 * a, 5 * np.sin(i * 2)), (-68, 34 + 42 * a, 9 * np.sin(i * 2 + 1))], [2.4, 4.4, 5, .5], n=20, flat=((0, 0, 1), .22)), veil, 'tail', k=1.2, zone='fin')
    for i in range(6): x = 8 - i * 6; s.add(tube([(x, 56 - abs(i - 1) * 1.5, 0), (x - 6, 66 - i * .8, 0), (x - 14, 71 - i * 2.4, 1.5 * (i % 2))], [2, 3.2, .4], n=12, flat=((0, 0, 1), .25)), veil, 'body', k=1.2, zone='fin')
    for z in (1, -1):
        b = 'fin' + ('L' if z > 0 else 'R'); s.bone(b, (0, 36, 13 * z), 'body')
        for i in range(5): a = (i - 1) * .3; s.add(tube([(1 - i, 36, 13 * z), (-8 - 2 * i, 34 - 6 * a, 25 * z), (-18 - 3 * i, 27 - 14 * a, 34 * z), (-28 - 2 * i, 18 - 16 * a, 37 * z)], [2, 3.6, 3.6, .4], n=16, flat=((.2, 1, 0), .24)), veil, b, k=1.1, zone='fin')
    s.add(tube([(8, 56, 0), (16, 72, 0), (30, 76, 0), (37, 66, 0)], [1.7, 1.3, 1.1, 1], n=22), sc, 'lamp', k=1.4)
    gold = lambda P, u, v, n: mixc('#8a5a1e', '#ffe28a', sm(-.35, .9, n[:, 1] * .7 + n[:, 0] * .5))
    s.add(tube([(37, 66, 0), (37, 62.6, 0)], [1.4, 4.4], n=8), gold, 'lamp', k=.4, zone='fin'); s.add(ell((37, 56.4, 0), (4.8, 6, 4.8)), '#ffd070', 'lamp', k=.4, zone='glow'); s.add(tube([(37, 50.8, 0), (37, 48.8, 0)], [4.2, 2.6], n=8), gold, 'lamp', k=.4, zone='fin')
    for i in range(6): a = i / 6 * 2 * np.pi; c, q = np.cos(a), np.sin(a); s.add(tube([(37 + 3.6 * c, 62.4, 3.6 * q), (37 + 5.6 * c, 56.4, 5.6 * q), (37 + 3.6 * c, 50.6, 3.6 * q)], [.6, .6, .6], n=10), gold, 'lamp', k=.2, zone='fin')
    s.clips['idle'] = (2.8, {'root@': lambda t: (0, S2(2.4)(t), 0), 'body': lambda t: (0, S2(4)(t), S2(3, .2)(t)), 'mid': lambda t: (0, S2(9, .2)(t), 0), 'tail': lambda t: (0, S2(16, .35)(t), 0), 'jaw': lambda t: (0, 0, -4 + S2(4, .3)(t)), 'lamp': lambda t: (S2(5)(t), 0, S2(5, .4)(t)), 'finL': lambda t: (S2(14)(t), 0, 0), 'finR': lambda t: (S2(14, .5)(t), 0, 0)})
    lunge(s, .75, 16, {'jaw': ((0, 0, -26), (0, 0, 8)), 'tail': ((0, 24, 0), (0, -24, 0)), 'lamp': ((0, 0, 20), (0, 0, -20))}); return s
