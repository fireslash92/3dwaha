# وحوش النهر الأسود (الفصل السادس عشر): حيّة النسيان، والقضاعة، والجرّة الماشية
from kit import *
from regionals import lunge
ALL = {}
def mon(f): ALL[f.__name__] = f; return f
CLAY = lambda P, u, v, n: mixc(mixc('#6a2f22', '#e08a5a', sm(-.5, .9, n[:, 1] * .7 + n[:, 0] * .5)), '#f6d8b0', .8 * sm(.55, .8, np.sin(P[:, 1] * .9)) * sm(.2, .6, fbm(P, .12)))

@mon
def lethe():
    "the serpent of forgetting: coils of ink with a pale belly, a cracked potter's jar for a hood, shards of painted clay for scales along her back, hand-shaped hollows glowing on her throat, whiskers that drip ink"
    s = Sculpt(); s.zone('', tris=13000, h=1.1, size=1024, ao=.75); s.zone('clay', tris=8500, h=.8, size=1024, ao=.6); s.zone('glow', tris=1500, h=.6, size=128, ao=0, light=.35); s.zone('eye', tris=800, h=.4, size=256, ao=0, light=.1)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 20, 0), 'root'); s.bone('neck', (-4, 52, 0), 'body'); s.bone('chest', (-2, 88, 0), 'neck'); s.bone('head', (6, 122, 0), 'chest')
    def ink(P, u, v, n):
        C = mixc('#0a0c1e', '#37508a', sm(-.5, .9, n[:, 1] * .7 + n[:, 0] * .4)); sc = sm(.35, .9, np.sin(P[:, 1] * 1.5 + np.arctan2(P[:, 2], P[:, 0]) * 3) * np.cos(np.arctan2(P[:, 2], P[:, 0]) * 9)); return mixc(C, '#6ab0c8', .45 * sc)
    def belly(P, u, v, n): return mixc(mixc('#7a8ab0', '#f2ecdc', sm(-.5, .7, n[:, 0])), '#4a5a88', .7 * sm(.55, .9, np.sin(P[:, 1] * 1.1)))
    # the coils on the ground, then the rising neck
    T = np.linspace(0, 1, 30); pts = []; rad = []
    for t in T: a = t * 4.1 * np.pi + .9; r = 41 - 19 * t; pts.append((r * np.cos(a) - 2, 12 + 27 * t, r * np.sin(a) * .95)); rad.append(5 + 9 * min(1, t * 3))
    s.add(tube(pts, rad, n=70), ink, [('root', 0), ('root', .5), ('body', 1)], k=2)
    a = 4.1 * np.pi + .9; e = A(22 * np.cos(a) - 2, 39, 21 * np.sin(a))
    s.add(tube([e, (-12, 52, 4), (-15, 70, 0), (-5, 92, 0), (-2, 108, 0), (5, 120, 0)], [14, 14.5, 14, 13, 12, 11], n=34), ink, [('body', 0), ('neck', .35), ('chest', .75), ('head', 1)], k=3)
    s.add(tube([(-3, 52, 4), (-6, 70, 0), (4, 92, 0), (7, 107, 0), (12, 116, 0)], [9.5, 10, 9.4, 8.6, 7], n=26), belly, [('body', 0), ('neck', .35), ('chest', .75), ('head', 1)], k=2)
    # a tail that lifts at the back with a spill of ink
    s.bone('tail', (-34, 14, 20), 'root'); p0 = A(*pts[0]); s.add(tube([p0, p0 + A(-16, 4, 6), p0 + A(-28, 18, 8), p0 + A(-24, 34, 6), p0 + A(-32, 46, 4)], [5, 5, 4, 2.8, .3], n=20), ink, [('root', 0), ('tail', .4), ('tail', 1)], k=1.6)
    # hollows of hands on her throat
    for y, z, q in ((76, 7, 1), (76, -7, -1), (98, 5.6, 1), (98, -5.6, -1)):
        x = 2.6 if y < 80 else 12.2; s.add(ell((x, y, z), (2.4, 4.2, 3.6)), '#8ff0ff', 'neck' if y < 80 else 'chest', k=.3, zone='glow')
        for j in range(4): d = (j - 1.5) * .42; s.add(tube([(x, y + 3, z + d * 4), (x - .4, y + 8 - abs(d) * 2, z + d * 8)], [1.2, .5], n=6), '#8ff0ff', 'neck' if y < 80 else 'chest', k=.2, zone='glow')
    # head: long, sad, heavy-browed
    def hd(P, u, v, n): return mixc(ink(P, u, v, n), '#f2ecdc', .85 * sm(-.1, -.7, n[:, 1]) * sm(126, 120, P[:, 1]))
    s.add(ell((12, 128, 0), (18, 13, 15)), hd, 'head', k=3); s.add(tube([(18, 126, 0), (32, 121, 0), (42, 117, 0)], [11.4, 9.6, 5.6], n=14, flat=((0, 1, 0), .72)), hd, 'head', k=3)
    s.bone('jaw', (18, 118, 0), 'head'); s.add(tube([(16, 117, 0), (28, 111, 0), (38, 107.6, 0)], [8.6, 7, 3.4], n=12, flat=((0, 1, 0), .5)), belly, 'jaw', k=1.2)
    for z in (1, -1):
        s.add(tube([(35, 116, 5 * z), (36, 111, 5.4 * z), (35, 106, 5 * z)], [1.7, 1.2, .1], n=8), '#fff6e0', 'head', k=.3); eyeball(s, (21, 131.5, 10 * z), 5.6, (.72, .02, .72 * z), iris='#58e0e8', pup=.22, iri=.8, lid=.34, lidc='#24346a', tilt=-12 * z, rim='#060818', glow=.4)
        s.add(tube([(12, 136, 13 * z), (22, 139.6, 11.4 * z), (30, 139, 6 * z)], [2.4, 3, 1], n=12), ink, 'head', k=1)
        s.bone('b' + ('L' if z > 0 else 'R'), (38, 117, 6 * z), 'head'); s.add(tube([(38, 117, 6 * z), (44, 112, 14 * z), (38, 100, 20 * z), (42, 88, 22 * z), (36, 80, 20 * z)], [1.9, 1.6, 1.3, 1, 1.9], n=24), lambda P, u, v, n: mixc('#37508a', '#8ff0ff', sm(.5, 1, u)), 'b' + ('L' if z > 0 else 'R'), k=.5)
    # the jar she wears: a broken Bahla water jar, its mouth up, one side gone
    J = [(-6, 120, 0), (-10, 130, 0), (-15, 146, 0), (-18, 160, 0), (-20, 170, 0)]
    def pot(P, u, v, n):
        C = CLAY(P, u, v, n); a = np.arctan2(P[:, 2], P[:, 0] + 14); z = np.abs(((P[:, 1] * .9 + 2.6 * np.abs(((a * 3) % 2) - 1)) % 13) - 6) < 1.1; C = C.copy(); C[z & (P[:, 1] > 134) & (P[:, 1] < 158)] = rgb('#2a4a8a'); return C
    s.add(cut(tube(J, [17, 22, 23, 15, 12], n=26), (6, 128, 0), (1, .25, 0)), pot, 'head', k=.8, zone='clay'); s.add(ring((-20.4, 171, 0), 11.6, 2.6, (-.15, 1, 0)), CLAY, 'head', k=.6, zone='clay')
    for z in (1, -1): s.add(tube([(-17, 166, 10 * z), (-16, 166, 24 * z), (-12, 152, 27 * z), (-12, 142, 21 * z)], [2.6, 2.8, 2.8, 2.2], n=18), CLAY, 'head', k=.7, zone='clay')
    for i in range(5): t = (i - 2) * .5; s.add(tube([(2, 140 - abs(t) * 4, 19 * np.sin(t)), (7, 147 - abs(t) * 7, 21 * np.sin(t))], [4.2, .3], n=7), pot, 'head', k=.5, zone='clay')
    # shards down her back and coils
    for i in range(7): t = i / 6; y = 112 - 58 * t; x = -13 - 13 * np.sin(t * np.pi); s.add(tube([(x + 3, y, 0), (x - 8, y + 6, 0), (x - 15, y + 15, 0)], [8 - 2 * abs(t - .4), 6, .4], n=10, flat=((0, 0, 1), .32)), pot, 'chest' if t < .3 else 'neck' if t < .75 else 'body', k=.7, zone='clay')
    for i in range(9): j = 4 + i * 2; p = A(*pts[j]); o = A(p[0], 0, p[2]); o = o / (np.linalg.norm(o) + 1e-6); R = rad[j]; s.add(tube([p + A(0, R * .7, 0) + o * R * .4, p + A(0, R * 1.25, 0) + o * R * .9, p + A(0, R * 1.5, 0) + o * R * 1.35], [5, 4, .4], n=8, flat=(tuple(np.cross(o, (0, 1, 0))), 1)), pot, 'root', k=.6, zone='clay')
    s.clips['idle'] = (3.4, {'neck': lambda t: (S2(4)(t), 0, S2(4, .2)(t)), 'chest': lambda t: (S2(4, .2)(t), S2(6, .1)(t), S2(4, .4)(t)), 'head': lambda t: (S2(3, .3)(t), S2(9, .2)(t), S2(5, .6)(t)), 'jaw': lambda t: (0, 0, S2(4)(t) - 4), 'bL': lambda t: (S2(9, .2)(t), 0, S2(7)(t)), 'bR': lambda t: (-S2(9, .3)(t), 0, S2(7, .1)(t)), 'tail': lambda t: (S2(12)(t), S2(9, .3)(t), 0)})
    lunge(s, .9, 16, {'neck': ((0, 0, 16), (0, 0, -18)), 'chest': ((0, 0, 12), (0, 0, -16)), 'head': ((0, 0, -8), (0, 0, 20)), 'jaw': ((0, 0, -26), (0, 0, 4))}); return s

@mon
def otter():
    "a river otter on his hind legs: long wet back, cream front, round cheeks, a rope belt and a broken oar on his shoulder"
    s = Sculpt(); s.zone('', tris=10000, h=.8, size=1024, ao=.7); s.zone('trim', tris=3400, h=.6, size=256, ao=.5); s.zone('eye', tris=500, h=.35, size=128, ao=0, light=.05)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 18, 0), 'root'); s.bone('head', (3, 50, 0), 'body')
    def fur(P, u, v, n):
        C = mixc('#3a241c', '#a06a48', sm(-.5, .9, n[:, 1] + .25 * fbm(P * A(1, .4, 1), .5))); return mixc(C, '#f4e0c0', .95 * sm(.25, .65, n[:, 0] + .15 * fbm(P, .4)) * sm(12, 6, np.abs(P[:, 2])))
    s.add(tube([(-3, 9, 0), (-1, 20, 0), (1, 34, 0), (3, 47, 0)], [13, 14.6, 12, 9], n=20), fur, [('body', 0), ('body', .8), ('head', 1)], k=3)
    def face(P, u, v, n): return mixc(mixc('#3a241c', '#a06a48', sm(-.5, .9, n[:, 1])), '#f4e0c0', .95 * sm(56.5, 53, P[:, 1] + .3 * np.abs(P[:, 2])) * sm(2, 8, P[:, 0]))
    s.add(ell((5, 57, 0), (13, 11, 13.4)), face, 'head', k=3); s.add(ell((15.4, 54, 0), (6.4, 5.4, 8)), face, 'head', k=2.6); s.add(ell((21.4, 57, 0), (2.5, 2, 3.2)), '#1e1416', 'head', k=.5)
    for z in (1, -1):
        s.add(ell((16, 52.4, 4.2 * z), (5, 4.4, 4.6)), '#f8ead0', 'head', k=1.2); eyeball(s, (14.6, 60.6, 6.6 * z), 3.5, (.86, .05, .5 * z), iris='#5a3018', pup=.5, iri=.95, lid=.1, lidc='#8a5a3e', tilt=-9 * z)
        s.add(ell((1, 66, 10 * z), (2.8, 3.8, 3.6)), face, 'head', k=.8)
        nm = 'L' if z > 0 else 'R'; s.bone('a' + nm, (3, 38, 10 * z), 'body'); s.bone('l' + nm, (1, 9, 8 * z), 'root')
        s.add(tube([(2, 40, 9 * z), (9, 31, 14 * z), (17, 31, 9 * z)] if z < 0 else [(2, 40, 9), (7, 36, 17), (11, 46, 17)], [5, 4.2, 3.6], n=14), fur, 'a' + nm, k=1.6)
        for j in range(4): q = (j - 1.5) * 1.7; b = A(17, 31, -9) if z < 0 else A(11, 46, 17); s.add(tube([b, b + (A(4, -1, q) if z < 0 else A(3, 2.4, q))], [1.5, .9], n=6), '#4a2e24', 'a' + nm, k=.6)
        s.add(ell((0, 10, 8 * z), (8, 8, 6.6)), fur, 'l' + nm, k=2); s.add(tube([(0, 3, 9 * z), (8, 2.8, 10 * z), (13, 2, 11 * z)], [3, 3, 2.2], n=8, flat=((0, 1, 0), .6)), '#4a2e24', 'l' + nm, k=1)
    s.bone('tail', (-12, 9, 0), 'root'); s.add(tube([(-9, 10, 0), (-20, 6, 0), (-32, 5, 3), (-43, 9, 8)], [7, 5.6, 4, 1], n=18), fur, [('root', 0), ('tail', .4), ('tail', 1)], k=2)
    rope = lambda P, u, v, n: mixc('#8a6030', '#f0d08a', sm(-.3, .5, np.sin(P[:, 1] * 2.6 + np.arctan2(P[:, 2], P[:, 0]) * 9)))
    s.add(ring((-1, 23, 0), 14.6, 1.9, (.05, 1, 0), (1, 1)), rope, 'body', k=.5, zone='trim'); s.add(ell((13.6, 23, 3), (2.6, 3, 3)), rope, 'body', k=.4, zone='trim'); s.add(tube([(14, 22, 4), (16, 14, 6)], [1.4, 1.1], n=8), rope, 'body', k=.3, zone='trim')
    wood = lambda P, u, v, n: mixc('#4a3020', '#c0905a', sm(-.5, .8, n[:, 1] + .3 * np.sin(P[:, 1] * .3 + P[:, 0])))
    s.add(tube([(20, 22, 18), (11, 46, 19), (1, 72, 20)], [1.9, 2, 2], n=20), wood, 'aL', k=.3, zone='trim'); s.add(tube([(1, 72, 20), (-3, 82, 20.4), (-7, 92, 21)], [3, 7.4, 6.6], n=14, flat=((1, .35, 0), .25)), wood, 'aL', k=.5, zone='trim')
    s.clips['idle'] = (2.4, {'body': lambda t: (S2(2)(t), 0, S2(1.4, .2)(t)), 'head': lambda t: (S2(6, .2)(t), S2(9)(t), S2(4, .5)(t)), 'tail': lambda t: (0, S2(16)(t), 0), 'aR': lambda t: (0, 0, S2(8, .3)(t))})
    lunge(s, .7, 12, {'body': ((0, 0, 10), (0, 0, -22)), 'aL': ((0, 0, 30), (0, 0, -40))}); return s

@mon
def jarling():
    "a walking jar: a fat painted clay jar with a lid like a hat, two shy eyes shining inside a crack, stubby feet and handle arms"
    s = Sculpt(); s.zone('', tris=9000, h=.8, size=1024, ao=.7); s.zone('trim', tris=2200, h=.6, size=256, ao=.5); s.zone('eye', tris=500, h=.35, size=128, ao=0, light=.25)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 12, 0), 'root'); s.bone('head', (0, 54, 0), 'body')
    def pot(P, u, v, n):
        C = CLAY(P, u, v, n).copy(); a = np.arctan2(P[:, 2], P[:, 0]); w = 2.4 * np.abs(((a * 5 / np.pi) % 2) - 1); C[(np.abs(P[:, 1] - 42 - w) < 1) | (np.abs(P[:, 1] - 16 - w) < 1)] = rgb('#2a4a8a'); C[np.abs(P[:, 1] - 47.4) < .7] = rgb('#f6e4c0'); return C
    s.add(cut(tube([(0, 7, 0), (0, 14, 0), (0, 28, 0), (0, 42, 0), (0, 52, 0)], [11, 18, 23, 18, 12], n=26), (0, 6, 0), (0, -1, 0)), pot, 'body', k=1); s.add(ring((0, 52.4, 0), 12, 2.4), pot, 'body', k=.8)
    s.add(ell((18.6, 31, 0), (6.4, 7.4, 12)), lambda P, u, v, n: np.tile(rgb('#140c18'), (len(P), 1)), 'body', k=.2)
    for i in range(10): a = i / 10 * 2 * np.pi; c, q = np.sin(a), np.cos(a); s.add(tube([(21 - 2.6 * abs(q), 31 + 7 * c, 11.4 * q), (21.6 - 4 * abs(q), 31 + 10 * c, 15 * q)], [1.9, .5], n=6), CLAY, 'body', k=.4, zone='trim')
    for z in (1, -1):
        eyeball(s, (23, 31.6, 5 * z), 3.9, (1, 0, .12 * z), iris='#58e0e8', pup=.34, iri=.95, lid=.16, lidc='#241420', glow=.5)
        nm = 'L' if z > 0 else 'R'; s.bone('a' + nm, (0, 42, 17 * z), 'body'); s.bone('l' + nm, (1, 9, 8 * z), 'root')
        s.add(tube([(0, 44, 15 * z), (1, 45, 26 * z), (3, 34, 30 * z), (7, 26, 26 * z)], [3, 3, 3, 3.6], n=18), pot, 'a' + nm, k=.9)
        s.add(tube([(1, 10, 8 * z), (2, 3.6, 9 * z), (7, 2.8, 9.6 * z)], [4.4, 4, 3.4], n=10), CLAY, 'l' + nm, k=1)
    s.add(tube([(0, 54, 0), (0, 57, 0), (0, 62, 0)], [14, 12, 4], n=12), pot, 'head', k=.8); s.add(ell((0, 64.6, 0), (3.6, 3.4, 3.6)), '#2a4a8a', 'head', k=.5)
    for j in range(3): s.add(tube([(-2 + j, 56, 5 * (j - 1)), (-6 + j * 3, 66 + j * 2, 10 * (j - 1)), (-4 + j * 5, 74, 13 * (j - 1))], [1, .9, .2], n=10, flat=((0, 0, 1), .6)), '#5fae7a', 'head', k=.3, zone='trim')
    s.clips['idle'] = (1.6, {'body': lambda t: (S2(5)(t), 0, S2(2, .2)(t)), 'head': lambda t: (S2(7, .1)(t), 0, S2(5, .3)(t)), 'head@': lambda t: (0, abs(S2(2)(t)), 0), 'aL': lambda t: (S2(9)(t), 0, 0), 'aR': lambda t: (S2(9)(t), 0, 0)})
    lunge(s, .7, 12, {'body': ((0, 0, 16), (0, 0, -26)), 'head': ((0, 0, 20), (0, 0, -10))}); return s
