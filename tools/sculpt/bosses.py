# زعماء الفصول: الغول الأبيض، العفريت، السلطان، حارس النور، حيّة العين، تنّين المستنقع
from kit import *
ALL = {}
def boss(f): ALL[f.__name__] = f; return f

def coat(s, prims_upto, centre, dirs, L, w, base, tip, bone, lean=.28, ymin=None, skip=None, flat=.42, curl=.3, k=1.4, zone='', flow=(0, -1, 0), jit=.18, seed=3, snap_r=1.0):
    "locks of fur laid over a form in rows, each lying along the flow and lifting a little"
    rs = np.random.RandomState(seed); c = A(*centre); P = c + dirs * snap_r; P, N = s.snap(P, zone, it=7, upto=prims_upto); order = np.argsort(P[:, 1] if callable(flow) or flow[1] <= 0 else -P[:, 1])
    for i in order:
        p, n = P[i], N[i]
        if ymin is not None and p[1] < ymin or skip is not None and skip(p, n): continue
        f = A(*flow) if not callable(flow) else flow(p, n); t = f - (f @ n) * n
        if np.linalg.norm(t) < .15: t = t + A(-.4, 0, .1) - (A(-.4, 0, .1) @ n) * n
        d = unit(unit(t) + n * lean + rs.randn(3) * jit); q = rs.uniform(.85, 1.2); g = rs.uniform(-.05, .05)
        tuft(s, p, d, L * q, w * rs.uniform(.85, 1.15), np.clip(rgb(base) + g, 0, 1), np.clip(rgb(tip) + g, 0, 1), bone(p) if callable(bone) else bone, n, flat, curl, zone, k)

@boss
def yeti():
    s = Sculpt(); s.zone('', tris=8500, h=1.25, size=1024, ao=.62); s.zone('arm', tris=7000, h=1.15, size=1024, ao=.62); s.zone('face', tris=3600, h=.9, size=512); s.zone('horn', tris=900, h=.8, size=256); s.zone('eye', tris=500, h=.4, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 46, 0), 'root'); s.bone('head', (14, 106, 0), 'body'); s.bone('jaw', (24, 100, 0), 'head')
    for z, n in ((1, 'L'), (-1, 'R')): s.bone('arm' + n, (2, 98, 34 * z), 'body'); s.bone('fore' + n, (8, 62, 52 * z), 'arm' + n); s.bone('leg' + n, (-4, 40, 17 * z), 'root')
    deep, tipc = '#b4c6d6', '#ffffff'
    # the form under the fur
    s.add(ell((-4, 70, 0), (33, 40, 36)), deep, 'body'); s.add(ell((2, 88, 0), (29, 24, 41)), deep, 'body', k=10); s.add(ell((6, 58, 0), (28, 26, 30)), deep, 'body', k=10)
    s.add(ell((17, 111, 0), (20, 20, 20)), deep, 'head', k=9)
    for z, n in ((1, 'L'), (-1, 'R')):
        s.add(tube([(0, 96, 34 * z), (4, 78, 49 * z), (9, 56, 54 * z)], [17, 16, 14]), deep, [('arm' + n, 0), ('arm' + n, .55), ('fore' + n, 1)], k=8, zone='arm')
        s.add(tube([(9, 58, 54 * z), (14, 32, 51 * z)], [15, 14.5]), deep, 'fore' + n, k=5, zone='arm')
        s.add(tube([(-5, 42, 17 * z), (-1, 12, 20 * z)], [18, 14]), deep, 'leg' + n, k=8)
    n0 = len(s.p); D = scatter
    face = lambda p, n: p[0] > 24 and 94 < p[1] < 122 and abs(p[2]) < 13.5
    for z, n in ((1, 'L'), (-1, 'R')):
        coat(s, n0, (0, 26, 19 * z), D(34), 17, 5.2, deep, tipc, 'leg' + n, ymin=9, seed=5 + z, snap_r=16)
        coat(s, n0, (11, 44, 53 * z), D(56), 24, 5.4, deep, tipc, 'fore' + n, ymin=24, seed=8 + z, snap_r=20, skip=lambda p, n: abs(p[2]) < 36, zone='arm')
        coat(s, n0, (2, 82, 44 * z), D(56), 25, 5.8, deep, tipc, 'arm' + n, seed=11 + z, snap_r=18, skip=lambda p, n: abs(p[2]) < 24, lean=.34, zone='arm')
    coat(s, n0, (-2, 66, 0), D(150), 26, 6.2, deep, tipc, 'body', ymin=24, snap_r=40, skip=lambda p, n: p[1] > 104)
    coat(s, n0, (15, 110, 0), D(90), 19, 4.6, deep, tipc, 'head', snap_r=21, skip=lambda p, n: p[1] < 92 or p[0] > 27 and abs(p[2]) < 13 and p[1] < 124, flow=lambda p, n: A(-.5, -.75, np.sign(p[2]) * .5), lean=.42)
    for i in range(9):   # the beard, from cheek to cheek
        a = (i - 4) / 4; tuft(s, (31 - abs(a) * 9, 95 + abs(a) * 5, a * 14), (.35, -1, a * .35), 17 - abs(a) * 3, 4.8, '#b9cad8', tipc, 'jaw', (1, .1, a * .5), .5, .35, k=1.2)
    for i in range(5):   # the forelock
        a = (i - 2) / 2; tuft(s, (22, 130, a * 7), (.75, .25, a * .35), 11, 4.6, '#c3d2df', tipc, 'head', (0, 1, 0), .5, -.5, k=1.2)
    # face, hands and feet: cold blue skin
    F, Fd, Fl = '#7f9ab2', '#4d667f', '#a9c1d2'
    skin = lambda P, u, v, n: mixc(mixc(F, Fd, sm(.55, .3, fbm(P, 9))), Fl, sm(.35, .9, n[:, 1]) * .6)
    s.add(ell((26, 109, 0), (12, 14, 13.5)), skin, 'head', zone='face'); s.add(ell((35, 103.5, 0), (7.5, 6.5, 9.5)), skin, 'head', k=4, zone='face')
    s.add(tube([(33.5, 116.5, -10.5), (39, 114, -4), (38.8, 112.6, 0), (39, 114, 4), (33.5, 116.5, 10.5)], [3.4, 4, 3.4, 4, 3.4]), lambda P, u, v, n: mixc(Fd, F, sm(-.2, .9, n[:, 1])), 'head', k=2.5, zone='face')
    s.add(ell((41.6, 106.4, 0), (3, 2.3, 4.4)), '#3f566d', 'head', k=1.6, zone='face')
    for z in (1, -1): s.add(ell((43.6, 105.6, 1.9 * z), (1.4, 1, 1.1)), '#1d2a38', 'head', k=.6, op='-', zone='face')
    s.add(ell((40.5, 98.6, 0), (6, 3, 8.2)), '#3a1420', 'head', k=1, op='-', zone='face')
    s.add(ell((35, 95.8, 0), (7.4, 3.6, 9)), skin, 'jaw', k=1.2, zone='face')
    for z in (1, -1):
        s.add(tube([(40.6, 97, 5.6 * z), (42.6, 101, 6.2 * z), (42, 105.6, 6.6 * z)], [1.9, 1.6, .3]), '#f3efdf', 'jaw', k=.4, zone='face')
        s.add(tube([(41.6, 101, 2.4 * z), (42, 98, 2.4 * z)], [1.1, .3]), '#f3efdf', 'head', k=.3, zone='face')
        eyeball(s, (35.6, 111.6, 5.6 * z), 4.4, (1, -.05, .28 * z), iris='#38b6f2', bone='head', pup=.2, lid=.22, lidc=Fd, lidz='face', tilt=24 * z)
        s.add(ell((13, 112, 20 * z), (4, 6, 3.6)), skin, 'head', zone='face')
    for z, n in ((1, 'L'), (-1, 'R')):
        s.add(ell((16, 23, 50 * z), (11, 9.5, 9.5)), skin, 'fore' + n, zone='face')
        for i in range(4):
            y = i - 1.5; a = A(20 + abs(y) * -1, 19, 50 * z + y * 5.2); b = a + A(6, -8, y * .7); c = a + A(2.6, -15, y * .5)
            s.add(tube([a, b, c], [4, 3.7, 3.1]), skin, 'fore' + n, k=1.6, zone='face'); s.add(tube([c + A(1, .5, 0), c + A(2.6, -4.5, 0), c + A(.8, -8.5, 0)], [2.1, 1.5, .2]), '#24303d', 'fore' + n, k=.4, zone='face')
        s.add(tube([(15, 22, 42 * z), (22, 15, 38 * z), (21, 8, 39 * z)], [4.3, 3.8, 3]), skin, 'fore' + n, k=2, zone='face')
        s.add(ell((5, 7, 21 * z), (17, 8, 12)), skin, 'leg' + n, zone='face')
        for i in range(4): a = A(18, 5, 21 * z + (i - 1.5) * 5.4); s.add(ell(a, (6, 4.8, 3.2)), skin, 'leg' + n, k=1.6, zone='face'); s.add(tube([a + A(4, .6, 0), a + A(8.5, -.8, 0), a + A(11, -3.6, 0)], [2, 1.4, .2]), '#24303d', 'leg' + n, k=.4, zone='face')
        # horns: ringed, sweeping out and up
        hc = lambda P, u, v, N: mixc(mixc('#39516b', '#9cc4dc', sm(.1, 1, u)), '#223449', sm(.6, .95, np.sin(u * 62)) * sm(.95, .5, u) * .55)
        s.add(tube([(16, 122, 12 * z), (8, 132, 25 * z), (8, 146, 31 * z), (17, 157, 26 * z)], [6.4, 5.6, 3.8, .4], n=22), hc, 'head', zone='horn')
    grow(s, ('head', 'jaw'), (12, 104, 0), 1.24, (7, -3, 0))
    s.clips['idle'] = (3.2, {'body': lambda t: (0, 0, S2(1.6)(t)), 'body@': lambda t: (0, S2(1.4, .1)(t), 0), 'head': lambda t: (S2(2.5, .2)(t), S2(4, .35)(t), S2(2, .5)(t)), 'jaw': lambda t: (0, 0, -3 + S2(3, .1)(t)),
        'armL': lambda t: (S2(3, .1)(t), 0, S2(4)(t)), 'armR': lambda t: (S2(-3, .1)(t), 0, S2(4, .5)(t)), 'foreL': lambda t: (0, 0, 4 + S2(4, .8)(t)), 'foreR': lambda t: (0, 0, 4 + S2(4, .3)(t))})
    up = lambda t: sm(0, .35, t) - sm(.42, .6, t); dn = lambda t: sm(.38, .6, t) - sm(.75, 1, t)
    s.clips['attack'] = (.8, {'body': lambda t: (0, 0, 10 * up(t) - 16 * dn(t)), 'head': lambda t: (0, 0, 12 * up(t) - 6 * dn(t)), 'jaw': lambda t: (0, 0, -20 * (up(t) + dn(t))), 'armL': lambda t: (-26 * up(t), 0, 46 * up(t) + 26 * dn(t)), 'armR': lambda t: (26 * up(t), 0, 46 * up(t) + 26 * dn(t)), 'foreL': lambda t: (0, 0, 52 * up(t) + 8 * dn(t)), 'foreR': lambda t: (0, 0, 52 * up(t) + 8 * dn(t))})
    return s

def scaled(back, side, belly, na=9, nb=30, bell=.66, stripe=None, ub=(0, 1)):
    "snake skin for a tube: hex scales with dark edges, a pale belly in bands, darker along the back"
    def c(P, u, v, n):
        e, i = cells(v * na, u * nb); a = np.abs(v); g = np.sin(i * 12.9) * .06; C = mixc(back, side, sm(.05, .6, a)); C = C * (1 + g)[:, None]
        C = mixc(C, rgb(side) * 1.25 + .05, .35 * sm(.32, .0, e)); C = C * (1 - .42 * sm(.40, .60, e))[:, None]
        if stripe is not None: C = mixc(C, stripe, .8 * sm(.55, .75, np.sin(u * nb * .52)) * sm(.5, .2, a))
        q = (u * nb / 1.7) % 1; B = mixc(belly, rgb(belly) * .55, sm(.80, .97, q) + sm(.10, .0, q)); return mixc(C, B, sm(bell - .03, bell + .03, a))
    return c

def dragon_head(s, bone, jaw, back, side, belly, fin, iris, horn='#e8dcb8', whisk=False, fins=True, open_=1.0, eye='eye', z='', fz='fin'):
    "a serpent-dragon's head at the origin, looking along +X: open jaws, fangs, brow ridges, horns, fins at the cheeks"
    def sk(P, u, v, n):
        e, i = cells(np.arctan2(P[:, 2], P[:, 1] + 6) * 4.2, P[:, 0] / 3.4); C = mixc(back, side, sm(.75, -.1, n[:, 1])) * (1 + .05 * np.sin(i * 12.9))[:, None]; C = C * (1 - .30 * sm(.40, .60, e) * sm(26, 12, P[:, 0]))[:, None]; return mixc(C, belly, sm(-.25, -.75, n[:, 1]))
    lip = lambda P, u, v, n: mixc(sk(P, u, v, n), rgb(back) * .55, sm(1.6, .6, np.abs(P[:, 1] + 6.2)) * .0)
    s.add(ell((-1, 1, 0), (14, 11.5, 12)), sk, bone, k=5, zone=z)
    s.add(tube([(4, 1, 0), (18, .5, 0), (31, -1.6, 0)], [10.5, 8.2, 6.2]), sk, bone, k=5, zone=z)
    s.add(ell((29, .8, 0), (6.4, 4.6, 6.6)), sk, bone, k=3, zone=z)
    for q in (1, -1):
        s.add(tube([(1, 9, 8 * q), (10, 10.6, 8.2 * q), (19, 5.6, 5.4 * q)], [3, 3.4, 1.6]), back, bone, k=2.2, zone=z)   # the brow
        s.add(ell((4, -4, 9.4 * q), (9, 6, 4.6)), sk, bone, k=4, zone=z)                                                 # the cheek
        s.add(ell((34.4, 1.8, 3 * q), (1.7, 1.2, 1.3)), '#16100e', bone, k=.6, op='-', zone=z)
    dj = -open_
    j = [(1, -8, 0), (12, -11 + 1.5 * dj, 0), (22, -12.5 + 3.5 * dj, 0), (29, -11.5 + 5 * dj, 0)]
    s.add(tube(j, [7.4, 6.6, 5.6, 3.6], flat=((0, 1, 0), .72)), lambda P, u, v, n: mixc(mixc(side, belly, sm(-.1, -.7, n[:, 1])), '#8a2436', sm(.45, .8, n[:, 1]) * sm(3, 6, P[:, 0])), jaw, k=2.2, zone=z)
    s.add(ell((13, -6, 0), (15, 3.4, 5.6)), lambda P, u, v, n: mixc('#a03a4a', '#3a0c16', sm(16, 4, P[:, 0])), bone, k=.6, kc=.5, zone=z)
    s.add(tube([(8, -10 + dj, 0), (18, -9.5 + 2.4 * dj, 0), (27, -8 + 4 * dj, 0)], [2.8, 2.6, 1.2], flat=((0, 1, 0), .5)), '#d8596a', jaw, k=.5, kc=.4, zone=z)
    for q in (1, -1):
        for x, L, w in ((30, 8.5, 1.7), (24.5, 4.2, 1.2), (19.5, 3.8, 1.1), (14.5, 3.4, 1.1)): s.add(tube([(x, -4.4, (4.8 if x > 28 else 5.9) * q), (x - .3, -4.4 - L * .6, (5 if x > 28 else 6) * q), (x - 1.4, -4.4 - L, (4.6 if x > 28 else 5.7) * q)], [w, w * .7, .15], n=6), '#f6f0dc', bone, k=.35, kc=.3, zone=z)
        for x, L, w in ((27, 5.4, 1.3), (21, 3.4, 1.1), (16, 3, 1)): y = -10.2 + (x - 8) / 19 * 4.6 * dj; s.add(tube([(x, y, 3.8 * q), (x + .4, y + L, 4 * q)], [w, .15], n=5), '#f6f0dc', jaw, k=.35, kc=.3, zone=z)
        eyeball(s, (12.2, 5.6, 7.6 * q), 3.9, (.62, .16, .8 * q), iris=iris, bone=bone, zone=eye, slit=.85, pup=.42, iri=.86, white=iris, lid=.2, lidc=back, lidz=z, tilt=20 * q)
        s.add(tube([(-5, 8, 7 * q), (-15, 15, 10 * q), (-26, 18, 11 * q), (-34, 25, 10 * q)], [4, 3.2, 2, .3], n=16), lambda P, u, v, n: mixc(mixc(rgb(horn) * .5, horn, sm(0, .8, u)), rgb(horn) * .45, .5 * sm(.6, .95, np.sin(u * 48))), bone, k=1, zone=z)
        s.add(tube([(-3, 2, 11 * q), (-11, 3, 15 * q), (-18, 7, 17 * q)], [2.6, 1.8, .3], n=8), horn, bone, k=1, zone=z)
        if fins:
            o = A(-2, -3, 10.5 * q); tips = [A(-9, 14, 21 * q), A(-20, 8, 25 * q), A(-24, -2, 24 * q), A(-19, -12, 20 * q)]; G = []
            for i, tp in enumerate(tips): G.append([o + (tp - o) * w for w in (0, .5, .9)]); s.add(tube([o, o + (tp - o) * .55 + A(1.5, 1, 0), tp], [1.5, 1.1, .25], n=7), rgb(fin) * .6, bone, k=.7, zone=fz)
            GG = []
            for i in range(3): GG += [G[i], [(a + b) / 2 * 1.0 + (o - (a + b) / 2) * (.16 * kk) for kk, (a, b) in enumerate(zip(G[i], G[i + 1]))]]
            s.add(sheet(GG + [G[3]], .55), lambda P, u, v, n: mixc(rgb(fin) * .8, np.clip(rgb(fin) * 1.25 + .12, 0, 1), v), bone, k=.7, zone=fz)
        if whisk: s.add(tube([(31, -1, 6 * q), (40, 2, 12 * q), (50, -4, 15 * q), (58, -2, 16 * q)], [1.3, 1, .7, .2], n=14), fin, bone, k=.6, zone=fz)

def back_fin(s, pts, hs, fin, bone, lean=(-.55, 1, 0), z='fin', fr=(0, 1)):
    "a sail of spines and skin along a curve"
    C = spline(pts, len(hs)); L = A(*lean); G = []
    for i, (p, h) in enumerate(zip(C, hs)):
        d = (L if L.ndim == 1 else L[i]); d = unit(d) * h; G.append([p, p + d * .55, p + d * .93])
        if i < len(hs) - 1: p2 = (C[i] + C[i + 1]) / 2; h2 = (h + hs[i + 1]) / 2 * .68; G.append([p2, p2 + d / max(h, .1) * h2 * .55, p2 + d / max(h, .1) * h2 * .93])
        bn = bone(i / (len(hs) - 1)) if callable(bone) else bone
        s.add(tube([p - d * .1, p + d * .6, p + d], [1.5, 1, .2], n=6), rgb(fin) * .6, bn, k=.7, zone=z)
    s.add(sheet(G, .55), lambda P, u, v, n: mixc(rgb(fin) * .75, np.clip(rgb(fin) * 1.25 + .12, 0, 1), v), bone if not callable(bone) else [(bone(x), x) for x in np.linspace(0, 1, 7)], k=.7, zone=z)

@boss
def serpent():
    s = Sculpt(); s.zone('', tris=9500, h=1.1, size=1024, ao=.75); s.zone('fin', tris=3200, h=.62, size=512, ao=.5); s.zone('eye', tris=400, h=.4, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('coil', (0, 10, 0), 'root'); s.bone('n1', (-10, 34, 0), 'root'); s.bone('n2', (4, 62, 0), 'n1'); s.bone('n3', (2, 88, 0), 'n2'); s.bone('head', (6, 112, 0), 'n3'); s.bone('jaw', (10, 104, 0), 'head'); s.bone('tail', (-40, 10, 20), 'root'); s.bone('tail2', (-62, 20, 10), 'tail')
    bk, sd, be, fn = '#1f5f78', '#3f97ad', '#dcefe2', '#6fd6de'
    a = np.linspace(0, 2 * np.pi * 1.28, 12); ring_ = [(np.cos(t + 2.6) * 34, 12 + i * .6 if i < 9 else 15 + (i - 8) * 5, np.sin(t + 2.6) * 30) for i, t in enumerate(a)]
    low = [(-70, 36, 2), (-66, 22, 10), (-52, 9, 22)] + ring_[1:9]
    s.add(tube(low, [.8, 3.4, 6.4, 9.5, 11.5, 12.5, 13, 13, 13, 13, 13], n=40), scaled(bk, sd, be, 9, 74, stripe='#184a62'), [('tail2', 0), ('tail2', .06), ('tail', .18), ('coil', .4), ('coil', 1)], k=2)
    neck = [ring_[8], (-30, 20, -14), (-22, 34, -2), (-2, 50, 0), (6, 68, 0), (0, 86, 0), (0, 102, 0), (9, 112, 0)]
    s.add(tube(neck, [13, 13.4, 14, 14.6, 14, 12.4, 11, 10], n=30, up=(-1, .35, 0)), scaled(bk, sd, be, 9, 40, bell=.6, stripe='#184a62'), [('coil', 0), ('coil', .15), ('n1', .3), ('n2', .52), ('n3', .75), ('head', .97), ('head', 1)], k=2.5, wk=5)
    i0 = len(s.p); dragon_head(s, 'head', 'jaw', bk, sd, be, fn, '#ffc93a', whisk=True); place(s, i0, rot(0, 0, -8), (13, 115, 0), 1.18)
    back_fin(s, [(-33, 40, -3), (-15, 58, 0), (-9, 74, 0), (-12, 90, 0), (-9, 106, 0)], [7, 13, 17, 18, 17, 15, 11], fn, lambda u: ['n1', 'n1', 'n2', 'n2', 'n3', 'n3', 'head'][int(round(u * 6))], (-1, .45, 0))
    # the tail's fan
    o = A(-68, 32, 3); tips = [o + A(-6, 22, -8), o + A(-15, 20, 0), o + A(-20, 12, 6), o + A(-19, 2, 8)]
    for tp in tips: s.add(tube([o, (o + tp) / 2, tp], [1.6, 1.1, .2], n=6), rgb(fn) * .6, 'tail2', k=.7, zone='fin')
    s.add(sheet([[o, (o + tp) / 2, o + (tp - o) * .9] for tp in tips], .55), lambda P, u, v, n: mixc(rgb(fn) * .75, np.clip(rgb(fn) * 1.25 + .12, 0, 1), v), 'tail2', k=.7, zone='fin')
    s.clips['idle'] = (3.4, {'n1': lambda t: (S2(2)(t), 0, S2(2.4)(t)), 'n2': lambda t: (S2(3, .15)(t), 0, S2(-3, .1)(t)), 'n3': lambda t: (S2(3, .3)(t), 0, S2(3, .2)(t)), 'head': lambda t: (0, S2(5, .4)(t), S2(-3, .25)(t)), 'jaw': lambda t: (0, 0, 5 + S2(5, .1)(t)), 'tail': lambda t: (0, S2(5)(t), 0), 'tail2': lambda t: (S2(12, .2)(t), S2(10, .2)(t), 0)})
    up = lambda t: sm(0, .35, t) - sm(.4, .55, t); dn = lambda t: sm(.38, .55, t) - sm(.72, 1, t)
    s.clips['attack'] = (.75, {'n1': lambda t: (0, 0, 9 * up(t) - 20 * dn(t)), 'n2': lambda t: (0, 0, 14 * up(t) - 26 * dn(t)), 'n3': lambda t: (0, 0, 8 * up(t) - 8 * dn(t)), 'head': lambda t: (0, 0, -20 * up(t) + 36 * dn(t)), 'jaw': lambda t: (0, 0, -24 * dn(t) - 8 * up(t))})
    return s

@boss
def hydra():
    s = Sculpt(); s.zone('', tris=14000, h=1.35, size=1024, ao=.75); s.zone('frill', tris=5200, h=.8, size=512, ao=.5); s.zone('eye', tris=900, h=.4, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 30, 0), 'root'); s.bone('tail', (-44, 26, 0), 'body'); s.bone('tail2', (-70, 20, -14), 'tail')
    bk, sd, be, fr = '#2c5240', '#5a8a66', '#cfe0a4', '#c0402f'
    sc0 = scaled(bk, sd, be, 13, 1, bell=.7, stripe='#1f3d30'); bod = lambda P, u, v, n: mixc(sc0(P, P[:, 0] / 6.2 + 20, np.arctan2(P[:, 2], P[:, 1] - 31) / np.pi, n), mixc(be, rgb(be) * .55, sm(.8, .95, (P[:, 1] / 7) % 1)), sm(.35, .6, n[:, 0]) * sm(18, 26, P[:, 0]))
    s.add(tube([(-40, 28, 0), (-10, 33, 0), (24, 38, 0)], [20, 27, 24], n=16), bod, 'body', k=3)
    s.add(tube([(-36, 28, 0), (-58, 20, -6), (-78, 14, -20), (-88, 18, -36), (-84, 30, -46)], [19, 13, 8.5, 5, .8], n=26), scaled(bk, sd, be, 9, 30, bell=.66, stripe='#1f3d30'), [('body', 0), ('tail', .3), ('tail2', .7), ('tail2', 1)], k=5)
    sk = scaled(bk, sd, be, 8, 10, bell=1.2)
    for z, m in ((1, 'L'), (-1, 'R')):
        for x, nn in ((27, 'f'), (-28, 'b')):
            b = nn + m; s.bone(b, (x, 30, 20 * z), 'body'); s.add(ell((x, 26, 22 * z), (14, 16, 11)), sk, b, k=5); s.add(tube([(x, 24, 27 * z), (x + 5, 13, 32 * z), (x + 2, 4, 32 * z)], [10, 7.6, 7]), sk, b, k=4); s.add(ell((x + 6, 3.6, 32 * z), (10, 4.4, 8.4)), sd, b, k=3)
            for i in (-1, 0, 1): s.add(tube([(x + 12, 4, (32 + i * 5) * z), (x + 17.5, 3.6, (32 + i * 5.8) * z), (x + 20.5, .6, (32 + i * 6) * z)], [2.6, 1.7, .2], n=6), '#efe6c6', b, k=.8, kc=.4)
    NK = [('a', [(14, 44, -14), (2, 66, -24), (-10, 86, -32), (2, 104, -38)], 1.0, -26, -4), ('b', [(24, 48, 0), (26, 74, 0), (6, 98, 0), (14, 122, 0)], 1.16, 0, -4), ('c', [(20, 42, 14), (28, 60, 26), (24, 78, 34), (36, 92, 40)], 1.0, 24, -10)]
    for nm, pts, k, yaw, pit in NK:
        s.bone('n' + nm, pts[0], 'body'); s.bone('m' + nm, pts[2], 'n' + nm); s.bone('h' + nm, pts[3], 'm' + nm); s.bone('j' + nm, tuple(A(*pts[3]) + rot(0, -yaw, 0) @ A(3, -7, 0)), 'h' + nm)
        s.add(tube(pts, [15, 11.5, 9.6, 9], n=24, up=(-1, .3, 0)), scaled(bk, sd, be, 7, 27, bell=.56, stripe='#1f3d30'), [('body', 0), ('n' + nm, .2), ('m' + nm, .66), ('h' + nm, 1)], k=4, wk=5)
        i0 = len(s.p); dragon_head(s, 'h' + nm, 'j' + nm, bk, sd, be, fr, '#ffd23a', fins=True, fz='frill'); place(s, i0, rot(0, -yaw, 0) @ rot(0, 0, pit), tuple(A(*pts[3]) + rot(0, -yaw, 0) @ A(6, 4, 0)), k * .92)
        B = spline(pts, 9)[1:8] + unit(A(-1, .3, 0)) * 6; back_fin(s, B, [6, 9, 11, 11, 10, 8], fr, lambda u, nm=nm: ('n' if u < .55 else 'm') + nm, (-1, .5, 0), z='frill')
    back_fin(s, [(6, 58, 0), (-16, 58, 0), (-38, 46, 0), (-58, 32, -6)], [9, 14, 16, 15, 12, 8], fr, lambda u: 'body' if u < .8 else 'tail', (-.5, 1, 0), z='frill')
    C = {'body': lambda t: (0, 0, S2(1)(t)), 'tail': lambda t: (0, S2(6)(t), 0), 'tail2': lambda t: (0, S2(9, .2)(t), 0)}
    for i, m in enumerate('abc'):
        ph = i * .33; C['n' + m] = lambda t, ph=ph: (S2(3, ph)(t), S2(3, ph + .2)(t), S2(4, ph)(t)); C['m' + m] = lambda t, ph=ph: (S2(3, ph + .2)(t), 0, S2(-5, ph + .1)(t)); C['h' + m] = lambda t, ph=ph: (0, S2(6, ph + .4)(t), S2(4, ph + .3)(t)); C['j' + m] = lambda t, ph=ph: (0, 0, 6 + S2(7, ph)(t))
    s.clips['idle'] = (3.6, C); D = {}
    for i, m in enumerate('abc'):
        o = i * .1; up = lambda t, o=o: sm(o, .25 + o, t) - sm(.3 + o, .45 + o, t); dn = lambda t, o=o: sm(.28 + o, .45 + o, t) - sm(.6 + o, .8 + o, t)
        D['n' + m] = lambda t, up=up, dn=dn: (0, 0, 10 * up(t) - 26 * dn(t)); D['m' + m] = lambda t, up=up, dn=dn: (0, 0, 16 * up(t) - 28 * dn(t)); D['h' + m] = lambda t, up=up, dn=dn: (0, 0, -22 * up(t) + 40 * dn(t)); D['j' + m] = lambda t, up=up, dn=dn: (0, 0, -26 * dn(t) - 6 * up(t))
    s.clips['attack'] = (1.0, D); return s

@boss
def ifrit():
    s = Sculpt(); s.zone('', tris=9500, h=1.1, size=1024, ao=.8); s.zone('horn', tris=900, h=.8, size=256); s.zone('gold', tris=3200, h=.7, size=512); s.zone('eye', tris=400, h=.4, size=128, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('tail', (0, 46, 0), 'root'); s.bone('tail2', (-8, 24, 0), 'tail'); s.bone('body', (0, 62, 0), 'root'); s.bone('head', (6, 122, 0), 'body'); s.bone('jaw', (12, 124, 0), 'head')
    for z, n in ((1, 'L'), (-1, 'R')): s.bone('arm' + n, (0, 108, 33 * z), 'body'); s.bone('fore' + n, (2, 80, 48 * z), 'arm' + n); s.bone('hand' + n, (24, 66, 48 * z), 'fore' + n)
    B, L, D, F = '#a83420', '#d8583a', '#5a140e', '#ffb347'
    def sk(P, u, v, n):   # hot red skin: lighter on the muscles, embers glowing in the cracks
        q = fbm(P, 16); C = mixc(mixc(B, L, sm(.45, 1, n[:, 0] * .6 + n[:, 1] * .5 + .2)), D, sm(.2, -.8, n[:, 1]) * .55); r = np.abs(noise(P, 7) - .5) + np.abs(noise(P + 5, 13) - .5) * .5; return mixc(C, F, .85 * sm(.045, .012, r) * sm(.5, .62, q))
    def fl(P, u, v, n):   # the tail of smoke and fire, burning brighter toward its tip
        w = .5 + .5 * np.sin(v * 6.3 + u * 30 + fbm(P, 9) * 3); C = mixc(mixc(B, '#e0662c', sm(.1, .5, u)), F, sm(.45, .85, u)); C = mixc(C, '#ffe9a0', sm(.75, 1, u)); return mixc(C, D, .55 * sm(.75, .2, w) * sm(.95, .3, u))
    core = [(0, 66, 0), (-2, 46, 0), (-10, 28, 3), (-6, 14, 9), (8, 7, 6), (17, 6, -6), (12, 8, -18)]; tb = [('body', 0), ('tail', .18), ('tail2', .5), ('tail2', 1)]
    s.add(tube(core, [21, 18, 12, 8, 5.6, 3.6, .5], n=26), fl, tb, k=5)
    CC = spline(core, 26)
    for h in range(5):   # strands winding round it
        H = [c + rot(0, 0, 0) @ A(np.cos(h * 1.257 + i * .2), .0, np.sin(h * 1.257 + i * .2)) * np.interp(i, [0, 5, 12, 25], [17, 15, 8, .5]) for i, c in enumerate(CC)]; s.add(tube(H[::3] + [H[-1]], [8, 7.4, 6.4, 5.2, 4, 3, 2, 1.2, .4, .3], n=26), fl, tb, k=2.2)
    for i in range(9):   # tongues of flame licking up at the waist
        a = i * .698; p = A(np.cos(a) * 19, 47 - (i % 3) * 5, np.sin(a) * 19); tuft(s, p, (np.cos(a) * .55, 1, np.sin(a) * .55), 17 + (i % 2) * 5, 4.4, '#c8481f', '#ffd070', 'tail', (np.cos(a), 0, np.sin(a)), .55, -.5, k=2.2)
    # torso
    s.add(ell((0, 76, 0), (19, 20, 23)), sk, 'body', k=6); s.add(ell((1, 100, 0), (22, 20, 32)), sk, 'body', k=8); s.add(tube([(0, 112, 0), (5, 124, 0)], [15, 11]), sk, [('body', 0), ('head', 1)], k=6)
    for z in (1, -1):
        s.add(ell((15.5, 101, 12.5 * z), (9.5, 10.5, 13)), sk, 'body', k=2.6); s.add(ell((-6, 114, 16 * z), (12, 8, 14)), sk, 'body', k=6)
        for i, y in enumerate((86, 77.5, 69)): s.add(ell((16.6 - i * .8, y, 6.2 * z), (4.6, 4.8, 6)), sk, 'body', k=1.8)
        s.add(ell((8, 80, 18 * z), (10, 12, 6)), sk, 'body', k=3)
    # head: long jaw, heavy brow, pointed ears, a beard of flame
    s.add(ell((9, 137, 0), (15.5, 16, 14)), sk, 'head', k=3); s.add(ell((15, 128, 0), (11, 8.5, 10.5)), sk, 'jaw', k=4); s.add(ell((21.5, 124, 0), (5, 4.6, 6)), sk, 'jaw', k=3)
    s.add(tube([(18, 144.5, -11), (24.5, 140.6, -4.5), (24.4, 138.4, 0), (24.5, 140.6, 4.5), (18, 144.5, 11)], [2.8, 3.6, 3, 3.6, 2.8]), lambda P, u, v, n: mixc(B, D, sm(.4, -.4, n[:, 1])), 'head', k=2)
    s.add(tube([(24, 139, 0), (28.4, 133.6, 0)], [2.8, 3.8]), sk, 'head', k=2); 
    for z in (1, -1):
        s.add(ell((26, 132.8, 3 * z), (2.8, 2, 2.2)), sk, 'head', k=1.2); s.add(ell((29.4, 131.8, 2.1 * z), (1.1, .9, 1)), '#2a0806', 'head', k=.4, op='-')
        s.add(ell((18.6, 133, 9 * z), (5, 4, 4)), sk, 'head', k=2.4)
        s.add(tube([(6, 136, 13 * z), (0, 141, 21 * z), (-9, 148, 26 * z)], [4.6, 3.4, .3], flat=((.6, 0, .6 * z), .5)), sk, 'head', k=1.6)
        eyeball(s, (20.4, 137.4, 5.8 * z), 3.7, (1, -.04, .30 * z), iris='#ffc22e', bone='head', pup=.2, iri=.72, white='#fff2b8', lid=.2, lidc=D, lidz='', tilt=24 * z)
        s.add(tube([(26.4, 124.4, 5 * z), (28.6, 128, 5.6 * z), (27.8, 131.6, 5.8 * z)], [1.5, 1.2, .2], n=6), '#f7efd8', 'jaw', k=.3, kc=.3)
        s.add(tube([(6, 150, 9 * z), (0, 162, 19 * z), (6, 176, 24 * z), (18, 184, 20 * z)], [6, 5, 3.2, .3], n=22), lambda P, u, v, n: mixc(mixc('#241210', '#6a4032', sm(.1, 1, u)), '#120806', .6 * sm(.6, .95, np.sin(u * 60))), 'head', zone='horn')
    s.add(ell((26.2, 127.6, 0), (3.6, 1.7, 6)), '#2a0806', 'head', k=.7, op='-')
    for i in range(9):
        a = (i - 4) / 4; tuft(s, (20 - abs(a) * 8, 122 + abs(a) * 7, a * 11), (.55, -1, a * .3), 20 - abs(a) * 8, 3.6, D, F, 'jaw', (1, .3, a * .6), .55, .45, k=1)
    for i in range(7):   # hair: a crest of fire
        a = i / 6; tuft(s, (12 - a * 18, 152 - a * 6, 0), (-.5 - a * .5, 1 - a * .7, (i % 2 - .5) * .35), 22 - a * 4, 5, B, '#ffcf66', 'head', (0, 0, 1), .7, .3 * (1 if i % 2 else -1), k=1.6)
    # arms, bent, claws open
    for z, n in ((1, 'L'), (-1, 'R')):
        s.add(ell((-1, 107, 37 * z), (13, 13, 12)), sk, 'arm' + n, k=5); s.add(tube([(0, 104, 40 * z), (0, 90, 47 * z), (2, 78, 49 * z)], [10, 10.6, 8.4]), sk, 'arm' + n, k=4)
        s.add(tube([(2, 78, 49 * z), (13, 71, 50 * z), (25, 66, 48 * z)], [8.6, 9.4, 6.4]), sk, 'fore' + n, k=3); s.add(ell((30, 65, 47.5 * z), (7.4, 5.2, 7)), sk, 'hand' + n, k=3)
        for i in range(4):
            y = i - 1.5; a = A(35, 66, 47.5 * z + y * 3.8); b = a + A(6, 3.4, y * 1.6); c = b + A(5, -1.6, y * .8); s.add(tube([a, b, c], [2.9, 2.6, 2], n=8), sk, 'hand' + n, k=1.2); s.add(tube([c, c + A(3, -1.6, 0), c + A(5.4, -5, 0)], [1.7, 1.2, .15], n=6), '#1c0c0a', 'hand' + n, k=.4, kc=.3)
        s.add(tube([(29, 66, 41 * z), (34, 70, 37.5 * z), (40, 70, 37 * z)], [3, 2.7, 1.6], n=8), sk, 'hand' + n, k=1.6)
        gd = lambda P, u, v, n: mixc('#8a5a1c', '#ffd873', sm(-.5, .9, n[:, 1])) * (1 - .3 * sm(.55, .9, np.sin(np.arctan2(P[:, 1] - 70, P[:, 2]) * 60)))[:, None]
        s.add(tube([(13, 71, 50 * z), (24, 66.4, 48.2 * z)], [11, 8.8]), gd, 'fore' + n, zone='gold')
        for x, r in ((12.4, 11.8), (24.6, 9.4)): s.add(ring((x, 71.2 - (x - 13) * .42, (50 - (x - 13) * .16) * z), r - 1, 1.9, (1, -.42, -.16 * z)), '#f2c14e', 'fore' + n, k=.5, zone='gold')
        s.add(ring((4, 141, 22.4 * z), 3.8, .9, (.4, 0, 1)), '#f2c14e', 'head', zone='gold')
    # belt with a ruby, a collar of plates
    wd = lambda P, u, v, n: mixc('#8a5a1c', '#ffd873', sm(-.3, .9, n[:, 1] + .3 * np.sin(np.arctan2(P[:, 2], P[:, 0]) * 28)))
    s.add(ring((0, 60, 0), 22.4, 3.6, sq=(.8, 1.7)), wd, 'body', zone='gold'); s.add(ell((23.6, 60, 0), (3.6, 7.6, 7.6)), '#f2c14e', 'body', k=1, zone='gold'); s.add(ell((26, 60, 0), (3, 4.8, 4.8)), lambda P, u, v, n: mixc('#8a0f1e', '#ff6a5a', sm(.2, .9, n[:, 1])), 'body', k=.3, kc=.3, zone='gold')
    s.clips['idle'] = (3.0, {'root@': lambda t: (0, S2(2.6)(t), 0), 'body': lambda t: (0, S2(2, .2)(t), S2(1.4)(t)), 'head': lambda t: (0, S2(4, .4)(t), S2(2, .3)(t)), 'jaw': lambda t: (0, 0, -2 + S2(2.4)(t)), 'tail': lambda t: (S2(5)(t), 0, S2(4, .25)(t)), 'tail2': lambda t: (S2(8, .2)(t), S2(10)(t), S2(6, .4)(t)),
        'armL': lambda t: (S2(3, .1)(t), 0, S2(3)(t)), 'armR': lambda t: (S2(-3, .1)(t), 0, S2(3, .4)(t)), 'foreL': lambda t: (0, 0, S2(6, .3)(t)), 'foreR': lambda t: (0, 0, S2(6, .7)(t)), 'handL': lambda t: (0, 0, S2(7, .5)(t)), 'handR': lambda t: (0, 0, S2(7, .9)(t))})
    up = lambda t: sm(0, .35, t) - sm(.42, .58, t); dn = lambda t: sm(.38, .58, t) - sm(.75, 1, t)
    s.clips['attack'] = (.85, {'body': lambda t: (0, 0, 12 * up(t) - 18 * dn(t)), 'head': lambda t: (0, 0, 10 * up(t)), 'jaw': lambda t: (0, 0, -22 * (up(t) + dn(t))), 'armL': lambda t: (-30 * up(t), 0, 95 * up(t) + 30 * dn(t)), 'armR': lambda t: (30 * up(t), 0, 95 * up(t) + 30 * dn(t)), 'foreL': lambda t: (0, 0, 20 * up(t) - 20 * dn(t)), 'foreR': lambda t: (0, 0, 20 * up(t) - 20 * dn(t)), 'tail': lambda t: (0, 0, -14 * up(t) + 16 * dn(t))})
    return s

def feathers(s, arm, rad, rows, normal, bones, base, tip, bar=None, z=''):
    """a wing: the arm along a curve and rows of long flat feathers hung from it.
    rows: (count, u0, u1, first direction, last direction, length0, length1, width, lift off the plane, base colour, tip colour)"""
    N = unit(A(*normal)); C = spline(arm, 40); at = lambda u: C[int(np.clip(u, 0, 1) * 39)]; bn = lambda u: bones[0] if u < .45 else bones[1]
    for cnt, u0, u1, d0, d1, l0, l1, w, lift, bc, tc in rows:
        for i in range(cnt):
            t = i / max(1, cnt - 1); u = u0 + (u1 - u0) * t; d = unit(unit(A(*d0)) * (1 - t) + unit(A(*d1)) * t); L = l0 + (l1 - l0) * t; p = at(u) + N * lift; B, T = rgb(bc), rgb(tc); q = p + d * L; m = p + d * L * .5 + N * (.8 + lift * .3)
            S = unit(np.cross(d, N))
            def col(P, uu, v, n, p=p, d=d, S=S, B=B, T=T, i=i):
                x = (P - p) @ S; y = (P - p) @ d; C = mixc(B, T, sm(.25, 1, uu)); C = C * (1 - .28 * sm(.55, .15, np.abs(x)) - .12 * (np.sin(y * 1.6 + np.abs(x) * 1.7) > .6))[:, None]
                if bar is not None: C = mixc(C, bar, .75 * sm(.6, .8, np.sin(uu * 17)) * sm(.45, .6, uu))
                return C
            s.add(tube([p, m, p + d * L * .82, q], [w * .62, w, w * .86, w * .25], n=9, flat=(N, .2)), col, bn(u), k=.5, kc=.25, zone=z)
    s.add(tube(arm, rad, n=18), lambda P, u, v, n: mixc(base, tip, .5 + .5 * np.sin(u * 40 + v * 9) * .4), [(bones[0], 0), (bones[0], .4), (bones[1], .55), (bones[1], 1)], k=2, zone=z)

@boss
def guardian():
    s = Sculpt(); s.zone('', tris=16000, h=1.0, size=1024, ao=.75); s.zone('gold', tris=1500, h=.6, size=256); s.zone('eye', tris=700, h=.45, size=256, ao=0, light=0)
    s.bone('root', (0, 0, 0)); s.bone('body', (0, 60, 0), 'root'); s.bone('head', (3, 98, 0), 'body'); s.bone('tail', (-14, 46, 0), 'body')
    for z, n in ((1, 'L'), (-1, 'R')): s.bone('w' + n, (-2, 90, 17 * z), 'body'); s.bone('v' + n, (-4, 108, 48 * z), 'w' + n)
    G, C, K, W = '#d9a23f', '#fff0cf', '#8a5a22', '#fffaf0'
    s.add(ell((0, 72, 0), (21, 32, 23)), G, 'body'); s.add(ell((2, 92, 0), (17, 16, 20)), G, 'body', k=8); s.add(ell((4, 112, 0), (19, 17.5, 21)), G, 'head', k=6); n0 = len(s.p)
    D = scatter(150); front = lambda p, n: n[0] < .25
    rs = np.random.RandomState(4); P, N = s.snap(A(0, 74, 0) + D * 27, it=7, upto=n0)
    for i in np.argsort(P[:, 1]):
        p, n = P[i], N[i]
        if p[1] > 104 or p[1] < 42: continue
        t = A(0, -1, 0) - n * -n[1]; t = unit(t) if np.linalg.norm(t) > .15 else A(-1, 0, 0); f = sm(.05, .45, n[0]); bc, tc = mixc(G, '#e8c98a', f), mixc('#f2cf7a', C, f)
        d = unit(t + n * .22 + rs.randn(3) * .06); L = 15; a, b, c = p - d * 2, p + d * 7 + n * 1.6, p + d * L; S_ = unit(np.cross(d, n))
        def col(P, u, v, nn, p=p, d=d, S_=S_, bc=bc, tc=tc, f=float(f)):
            x = np.abs((P - p) @ S_); y = (P - p) @ d; Q = mixc(bc, tc, sm(.1, .8, u)); Q = mixc(Q, K, (.35 + .45 * f) * sm(1.1, .4, np.abs(y - 10.4 + x * .9))); return Q * (1 - .15 * sm(.5, .1, x))[:, None]
        s.add(tube([a, b, c], [4.4, 5.4, 1.6], n=8, flat=(n, .34)), col, 'body', k=1, kc=.3)
    # tail
    for i in range(9):
        a = (i - 4) / 4; tuft(s, (-13, 50 - abs(a) * 1, a * 9), (-.75, -.9, a * .55), 38 - abs(a) * 7, 5.6, G, C, 'tail', (-.7, .7, 0), .22, 0, k=.6)
    # head feathers, face discs, brows, tufts
    P, N = s.snap(A(4, 112, 0) + scatter(90) * 22, it=7, upto=n0)
    for i in np.argsort(P[:, 1]):
        p, n = P[i], N[i]
        if p[1] < 98 or n[0] > .42 and p[1] < 126: continue
        t = A(-.8, -.6, 0) - n * (A(-.8, -.6, 0) @ n); tuft(s, p, unit(t) + n * .25, 11, 4, G, '#f6dc9a', 'head', n, .4, .2)
    for z in (1, -1):
        disc = lambda P, u, v, n, z=z: (lambda r, a: mixc(mixc(mixc(W, '#f1d9a8', sm(3, 10, r)), '#c98f35', sm(9.6, 11, r)), K, sm(11.2, 12, r)) * (1 - .12 * (np.sin(a * 34) > .3) * sm(4, 7, r))[:, None])(np.hypot(P[:, 1] - 113, P[:, 2] - 9.2 * z), np.arctan2(P[:, 1] - 113, P[:, 2] - 9.2 * z))
        s.add(ell((18, 113, 9.2 * z), (5.6, 12.4, 11.8), rot(0, -14 * z, 0)), disc, 'head', k=1.6, kc=.6)
        eyeball(s, (21, 113.4, 8.8 * z), 6.6, (1, -.04, .22 * z), iris='#ffb81f', pup=.40, iri=.86, white='#5a3410', rim='#4a2a0c', bone='head', lid=.14, lidc='#b07a2a', lidz='', tilt=22 * z)
        for j in range(4): tuft(s, (22 - j * 1.5, 121 + j * 1.2, (3 + j * 3.4) * z), (.05 - j * .12, .55 + j * .1, .9 * z), 14 + j * 2.4, 3, '#c98f35', W, 'head', (1, .2, 0), .5, .2, k=.8)
        for j in range(4): tuft(s, (5 - j * 2.4, 126 - j * .6, (11 + j * 1.4) * z), (-.35, 1, (.42 + j * .1) * z), 25 - j * 3.6, 3.4, G, C if j else '#fff6dc', 'head', (.8, .2, .3 * z), .5, .2, k=.8)
    s.add(tube([(23, 111, 0), (29.6, 108.6, 0), (29.4, 101.4, 0)], [4.2, 3.4, .4], n=10), lambda P, u, v, n: mixc('#f0b440', '#7a4a16', sm(.5, 1, u)), 'head', k=.8, kc=.4)
    for i in range(5): a = (i - 2) / 2; tuft(s, (20, 103, a * 7), (.35, -1, a * .3), 12 - abs(a) * 3, 3.2, '#f1d9a8', W, 'head', (1, .3, 0), .5, .3, k=1)
    # wings spread wide
    for z, n in ((1, 'L'), (-1, 'R')):
        arm = [(-2, 88, 15 * z), (-5, 104, 33 * z), (-4, 110, 52 * z), (-3, 118, 72 * z)]
        feathers(s, arm, [7.5, 6.5, 5, 3], [
            (9, 1, .70, (0, .75, 1 * z), (0, -.75, .8 * z), 40, 52, 5.8, 0, G, C), (9, .66, .10, (0, -.85, .7 * z), (0, -1, .10 * z), 50, 34, 6.2, -.8, '#c98f35', '#f6e2b2'),
            (9, .98, .12, (0, .2, 1 * z), (0, -1, .12 * z), 25, 21, 5.4, 1.6, '#e0b050', '#fff3d6'), (8, .96, .10, (0, .3, 1 * z), (0, -1, .15 * z), 14, 13, 5, 3.0, W, '#f1d08a'),
            (9, .98, .12, (0, .2, 1 * z), (0, -1, .12 * z), 25, 21, 5.4, -2.2, '#c98f35', '#f1d08a')], (1, 0, 0), ('w' + n, 'v' + n), '#e8c070', W, bar=K)
        s.add(tube([(2, 48, 9 * z), (6, 38, 10 * z)], [7, 4.4]), G, 'body', k=3); s.add(tube([(6, 39, 10 * z), (8, 31, 10 * z)], [3, 2.6]), '#e9a93a', 'body', k=1)
        for a in (-26, 0, 26, 180): d = rot(0, -a, 0) @ A(1, 0, 0); p = A(8, 30, 10 * z); s.add(tube([p, p + d * 7 + A(0, -.6, 0), p + d * 10 + A(0, -4, 0)], [2.5, 2.2, 1.8], n=8), '#e9a93a', 'body', k=.8); s.add(tube([p + d * 10 + A(0, -4, 0), p + d * 13 + A(0, -6, 0), p + d * 13 + A(0, -11, 0)], [1.8, 1.3, .15], n=7), '#3a2614', 'body', k=.3, kc=.3)
    # the crescent it guards
    gd = lambda P, u, v, n: mixc('#a8701c', '#fff0a8', sm(-.4, .9, n[:, 1] + n[:, 0] * .4)); a = np.linspace(-2.35, 2.35, 9)
    s.add(tube([(25.5 - abs(q) * 1.6, 84 - np.cos(q) * 9, np.sin(q) * 9) for q in a], [.4, 1.7, 2.7, 3.2, 3.5, 3.2, 2.7, 1.7, .4], n=26, flat=((1, 0, 0), .6)), gd, 'body', zone='gold'); s.add(ell((26, 87, 0), (2.6, 3.6, 3.6)), lambda P, u, v, n: mixc('#ff9a2a', '#fff6c8', sm(-.2, .9, n[:, 1])), 'body', k=.2, zone='gold')
    s.add(ell((22.5, 125.5, 0), (2.4, 4.6, 3)), lambda P, u, v, n: mixc('#ff9a2a', '#fff6c8', sm(-.2, .9, n[:, 1])), 'head', k=.2, zone='gold')
    s.clips['idle'] = (2.6, {'root@': lambda t: (0, S2(4, .55)(t), 0), 'wL': lambda t: (S2(13)(t) - 2, 0, 0), 'wR': lambda t: (S2(-13)(t) + 2, 0, 0), 'vL': lambda t: (S2(14, -.13)(t), 0, 0), 'vR': lambda t: (S2(-14, -.13)(t), 0, 0), 'head': lambda t: (S2(4, .2)(t), S2(5, .4)(t), 0), 'tail': lambda t: (0, 0, S2(7, .3)(t))})
    up = lambda t: sm(0, .35, t) - sm(.4, .55, t); dn = lambda t: sm(.38, .55, t) - sm(.75, 1, t)
    s.clips['attack'] = (.8, {'body': lambda t: (0, 0, 14 * up(t) - 14 * dn(t)), 'head': lambda t: (0, 0, -8 * up(t) + 10 * dn(t)), 'wL': lambda t: (-40 * up(t) + 30 * dn(t), -25 * up(t) + 30 * dn(t), 0), 'wR': lambda t: (40 * up(t) - 30 * dn(t), 25 * up(t) - 30 * dn(t), 0), 'vL': lambda t: (-16 * up(t) + 20 * dn(t), 0, 0), 'vR': lambda t: (16 * up(t) - 20 * dn(t), 0, 0)})
    return s

@boss
def sultan():
    s = Sculpt(); s.zone('', tris=6000, h=1.15, size=1024, ao=.8); s.zone('cape', tris=5000, h=1.3, size=512, ao=.7); s.zone('trim', tris=6500, h=.75, size=512); s.zone('helm', tris=2200, h=.8, size=512); s.zone('eye', tris=300, h=.4, size=64, ao=0, light=0); s.zone('blade', tris=700, h=.5, size=256, ao=0, light=.3)
    s.bone('root', (0, 0, 0)); s.bone('skirt', (0, 62, 0), 'root'); s.bone('cape', (-14, 112, 0), 'root'); s.bone('cape2', (-26, 60, 0), 'cape'); s.bone('body', (0, 66, 0), 'root'); s.bone('head', (3, 126, 0), 'body')
    for z, n in ((1, 'L'), (-1, 'R')): s.bone('arm' + n, (0, 112, 27 * z), 'body')
    s.bone('foreL', (6, 84, 42), 'armL'); s.bone('foreR', (8, 86, -42), 'armR')
    R0, R1, GO, G1 = '#5a1c2c', '#8f3246', '#9a6a22', '#ffdc86'
    gold = lambda P, u, v, n: mixc(GO, G1, sm(-.5, .95, n[:, 1] * .8 + n[:, 0] * .4)) * (.9 + .2 * fbm(P, 5))[:, None]
    def brocade(P, u, v, n):   # dark cloth woven with small gold stars
        a = np.arctan2(P[:, 2], P[:, 0]) * 9 / np.pi * 2; b = P[:, 1] / 8.5; r = np.floor(b); fx = np.abs((a + .5 * (r % 2)) % 1 - .5); fy = np.abs(b % 1 - .5); C = mixc(R0, R1, sm(-.1, .9, n[:, 0] * .6 + n[:, 1] * .7)); star = (fx * 1.5) ** .55 + (fy * 1.0) ** .55; return mixc(C, '#c9963c', .8 * sm(.72, .6, star) * sm(70, 60, P[:, 1]))
    # the robe: a flared skirt of deep folds with a slit in front
    s.add(cut(tube([(0, 66, 0), (0, 40, 0), (1, 6, 0)], [18, 24, 33]), (0, 3, 0), (0, -1, 0)), brocade, 'skirt', k=3)
    for i in range(22):
        a = i / 22 * 2 * np.pi; c, q = np.cos(a), np.sin(a); s.add(cut(tube([(c * 15, 66, q * 17), (c * 23, 38, q * 24), (1 + c * 34, 4 + (i % 2) * 1.5, q * 34)], [2.4, 3.8, 5.2]), (0, 1, 0), (0, -1, 0)), brocade, 'skirt', k=3)
    s.add(ring((1, 3.6, 0), 36, 2.8, sq=(1.3, 1)), gold, 'skirt', k=1.2, zone='trim')
    s.add(tube([(20, 62, 0), (27, 38, 0), (37, 9, 0)], [7, 8.5, 8], flat=((1, .3, 0), .35)), lambda P, u, v, n: mixc(gold(P, u, v, n), '#4a1220', sm(6.4, 5.6, np.abs(P[:, 2])) * (1 - sm(.75, .55, np.abs((u * 6) % 1 - .5) * 2 + np.abs(P[:, 2]) / 5))), 'skirt', k=.6, zone='trim')
    # chest armour
    arm = lambda P, u, v, n: mixc(mixc('#3a1420', '#7a3044', sm(-.2, .9, n[:, 1] + n[:, 0] * .3)), '#b98a3a', .7 * sm(.75, .92, np.sin(P[:, 1] * .75 + np.abs(P[:, 2]) * .35)))
    s.add(ell((0, 78, 0), (17, 18, 20)), arm, 'body', k=4); s.add(ell((2, 100, 0), (20, 20, 27)), arm, 'body', k=8); s.add(tube([(0, 114, 0), (3, 126, 0)], [12, 9]), '#2a0e18', [('body', 0), ('head', 1)], k=4)
    s.add(ring((0, 68, 0), 19.6, 3, sq=(.8, 1.9)), gold, 'body', zone='trim'); s.add(ell((21, 68, 0), (3.4, 8, 8)), gold, 'body', k=1, zone='trim'); s.add(ell((23.6, 68, 0), (2.4, 5, 5)), lambda P, u, v, n: mixc('#1a0408', '#ff4a4a', sm(3, 4.6, np.hypot(P[:, 1] - 68, P[:, 2]))), 'body', k=.2, kc=.2, zone='trim')
    s.add(tube([(14, 119, -20), (22, 108, -9), (23.6, 101, 0), (22, 108, 9), (14, 119, 20)], [2.2, 2.6, 3.4, 2.6, 2.2], n=20), gold, 'body', zone='trim'); s.add(ell((25.6, 100, 0), (2.6, 4.6, 3.6)), '#ff4f55', 'body', k=.3, kc=.2, zone='trim')
    # layered pauldrons with thorns
    for z, n in ((1, 'L'), (-1, 'R')):
        for j in range(3):
            c = A(-1, 118 - j * 6.6, (27 + j * 4.6) * z); s.add(cut(ell(c, (17 - j * 1.6, 11, 14.4 - j), rot(-24 * z, 0, 0)), c + A(0, -3, 2 * z), (0, -1, -.55 * z)), lambda P, u, v, nn, c=c: mixc(arm(P, u, v, nn), gold(P, u, v, nn), sm(1.6, .8, (P[:, 1] - c[1] + 3) - (P[:, 2] - c[2] - 2 * z) * -.55 * z * -1 * -1 if False else (P - c - A(0, -3, 2 * z)) @ unit(A(0, 1, .55 * z)))), 'arm' + n, k=.6, kc=.4, zone='trim')
        for x in (-9, 0, 9): p = A(x, 126 - abs(x) * .28, 30 * z); s.add(tube([p, p + A(x * .25, 7, 5 * z), p + A(x * .2, 17, 5 * z)], [3.4, 2.2, .2], n=8), gold, 'arm' + n, k=.8, zone='trim')
    # arms: the right raises the sword, the left is held out, claws open
    sl = lambda P, u, v, n: mixc(R0, R1, sm(-.3, .9, n[:, 1])) * (1 - .22 * np.abs(np.sin(u * 16)))[:, None]
    A1 = {'L': [(0, 110, 30), (3, 96, 40), (7, 84, 42), (22, 80, 41), (32, 82, 38)], 'R': [(0, 110, -30), (3, 97, -41), (8, 86, -42), (22, 84, -44), (31, 90, -45)]}
    for n, p in A1.items():
        z = 1 if n == 'L' else -1; s.add(tube(p[:3], [10.5, 10, 8.6]), sl, 'arm' + n, k=3); s.add(tube(p[2:], [8.8, 9.6, 6]), sl, 'fore' + n, k=3)
        q0, q1 = A(*p[3]), A(*p[4]); d = unit(q1 - q0); s.add(tube([q0 - d * 4, q0 + d * 4, q1 - d], [8.4, 8.8, 6.4]), gold, 'fore' + n, zone='trim'); s.add(ring(q0 - d * 4, 8.6, 1.7, d), gold, 'fore' + n, k=.6, zone='trim')
        h = q1 + d * 4; s.add(ell(h, (6, 5, 5.6)), '#2a0e18', 'fore' + n, k=2)
        if n == 'L':
            for i in range(4): y = i - 1.5; a = h + A(3.6, 1.6, y * 3); b = a + A(5.4, 3, y * 1.6); c = b + A(4.6, -1, y * .6); s.add(tube([a, b, c, c + A(3.6, -2.6, 0)], [2.3, 2, 1.5, .2], n=10), gold, 'foreL', k=.8, zone='trim')
            a = h + A(0, 1, -4); s.add(tube([a, a + A(4, 5, -3), a + A(8, 8, -2)], [2.3, 1.9, .3], n=8), gold, 'foreL', k=.8, zone='trim')
        else:
            ax = unit(A(.42, 1, -.12)); 
            for i in range(4): s.add(ring(h + ax * (i - 1.5) * 2.9 + A(1.6, 0, 0), 3.2, 1.7, ax), gold, 'foreR', k=.5, zone='trim')
            s.add(tube([h - ax * 13, h + ax * 9], [1.9, 1.9]), '#1c0a10', 'foreR', zone='trim'); s.add(ell(h - ax * 14.5, (3.2, 3.2, 3.2)), gold, 'foreR', k=.6, zone='trim')
            e = unit(np.cross(ax, A(0, 0, 1))); s.add(tube([h + ax * 9 - e * 9 + ax * 2.5, h + ax * 9, h + ax * 9 + e * 9 + ax * 2.5], [1.2, 2.6, 1.2]), gold, 'foreR', k=.6, zone='trim')
            q = lambda y, x: h + ax * (9 + y) + e * x; B = [q(0, 0), q(18, -1.5), q(38, -1), q(56, 5), q(72, 15), q(84, 28)]
            s.add(tube(B, [3.6, 3.8, 4.6, 6, 5, .4], n=26, flat=((0, 0, 1), .2)), lambda P, u, v, n, h=h, e=e: mixc(mixc('#ff3a44', '#ffc2b0', sm(.35, .85, np.abs(v))), '#7a0f1e', .75 * sm(.10, .03, np.abs(np.abs(v) - .45)) * sm(.95, .7, u)), 'foreR', zone='blade')
    # cape: heavy folds spreading behind, its hem torn into points
    cp = lambda P, u, v, n: mixc(mixc('#2c0f1b', '#5a2136', sm(-.6, .7, n[:, 0] * -.3 + n[:, 1] * .6 + np.sin(np.arctan2(P[:, 2], P[:, 0]) * 26) * .25)), '#ff5a3c', .75 * sm(.90, 1, u) * sm(.35, .6, fbm(P, 6)))
    for i in range(19):
        a = np.radians(82 + i / 18 * 196); c, q = np.cos(a), np.sin(a); L = (2, 15, 6, 20)[i % 4]; rr = 1 + .10 * (i % 2)
        s.add(tube([(-3 + c * 13, 119, q * 27), (-5 + c * 23 * rr, 92, q * 34 * rr), (-9 + c * 36 * rr, 52, q * 42 * rr), (-14 + c * 50 * rr, 9 + L, q * 53 * rr), (-15 + c * 54, L - 1, q * 57)], [3.4, 4.6, 6, 5.2, .3], n=22, flat=((c, .1, q), .55)), cp, [('cape', 0), ('cape', .3), ('cape2', .75), ('cape2', 1)], k=3, zone='cape')
    s.add(tube([(8, 122, 20), (-9, 128, 22), (-16, 131, 0), (-9, 128, -22), (8, 122, -20)], [3, 6, 7.4, 6, 3], n=22), lambda P, u, v, n: mixc('#2c0f1b', '#6a2840', sm(-.3, .9, n[:, 1])), 'body', k=3, zone='cape')   # its high collar
    # head: a face lost in shadow, a veil, the great turban with its crown and a ruby
    s.add(ell((5, 135, 0), (13, 14.5, 12.6)), lambda P, u, v, n: mixc('#0d0508', '#3a1626', sm(.4, 1.1, fbm(P, 6))), 'head', k=3)
    s.add(tube([(9, 128.6, -12), (17.4, 129.6, -5), (18.8, 130, 0), (17.4, 129.6, 5), (9, 128.6, 12)], [5, 5.6, 5.6, 5.6, 5]), lambda P, u, v, n: mixc(R0, R1, sm(-.3, .8, n[:, 1] + .3 * np.sin(P[:, 1] * 2.4 + np.abs(P[:, 2]) * .4))), 'head', k=2); s.add(tube([(17, 127, 0), (20, 118, 0), (19, 107, 0)], [7.4, 6.8, .8], flat=((1, 0, 0), .4)), lambda P, u, v, n: mixc(R0, R1, sm(-.2, .9, n[:, 1] + .4 * np.sin(P[:, 2] * 1.6))), 'head', k=2)
    for z in (1, -1): s.add(tube([(18, 136.4, 2.4 * z), (17.4, 138, 5.8 * z), (14, 140.6, 9.6 * z)], [1.5, 2.5, .5], n=10, flat=((0, 1, 0), .8)), lambda P, u, v, n: mixc('#ff3838', '#fff0c8', sm(.4, .85, n[:, 0])), 'head', zone='eye')
    for i in range(5):
        y = 146.5 + i * 3.7; r = (14.6, 16.8, 16.8, 14.4, 9.6)[i]; ax = (.12 * (-1) ** i, 1, .16 * (-1) ** (i // 2)); s.add(ring((2, y, 0), r - 3.4, 5.4, ax, (1, .85)), lambda P, u, v, n, y=y, i=i: mixc('#4a1a2c', '#a8475c', sm(-.7, .9, n[:, 1] + .3 * np.sin(v * 40 + P[:, 1] * 1.6 * (-1) ** i))), 'head', k=.7, kc=.4, zone='helm')
    s.add(ell((2, 165, 0), (9, 6, 9)), '#8f3246', 'head', k=2, zone='helm'); s.add(ell((2, 152, 0), (13, 10, 13)), '#5a1c2c', 'head', k=.6, zone='helm')
    s.add(ring((3, 145, 0), 14.6, 2.2, (.1, 1, 0), (.8, 1.5)), gold, 'head', zone='trim')
    for i in range(7): a = (i - 3) * .36; h = 13 - abs(i - 3) * 2.4; c, q = np.cos(a), np.sin(a); p = A(3 + c * 16, 146 - c * 1.2, q * 16); s.add(tube([p, p + A(c * 3.4, h * .55, q * 3.4), p + A(c * 2, h, q * 2)], [2.4, 1.8, .2], n=8), gold, 'head', k=.8, zone='trim')
    s.add(ell((21.4, 150.6, 0), (2.6, 4.2, 3.4)), lambda P, u, v, n: mixc('#b0101e', '#ff9a8a', sm(.1, .95, n[:, 1])), 'head', k=.2, kc=.2, zone='trim')
    a = np.linspace(-2.2, 2.2, 7); s.add(tube([(2, 182 - np.cos(q) * 8.5, np.sin(q) * 8.5) for q in a], [.3, 1.5, 2.2, 2.6, 2.2, 1.5, .3], n=20), gold, 'head', zone='trim'); s.add(tube([(2, 168, 0), (2, 174, 0)], [2.4, 1.4]), gold, 'head', k=.6, zone='trim')
    s.clips['idle'] = (3.4, {'root@': lambda t: (0, S2(1.6)(t) + 1.6, 0), 'body': lambda t: (0, S2(2, .3)(t), S2(1.2)(t)), 'head': lambda t: (0, S2(4, .45)(t), S2(-1.6, .1)(t)), 'cape': lambda t: (S2(1.6)(t), 0, -2 + S2(2.4, .2)(t)), 'cape2': lambda t: (S2(2.6, .3)(t), 0, S2(5, .4)(t)), 'skirt': lambda t: (S2(1.2, .2)(t), 0, S2(1.4, .5)(t)), 'armL': lambda t: (0, 0, S2(3, .2)(t)), 'foreL': lambda t: (S2(5, .5)(t), 0, S2(5, .4)(t)), 'armR': lambda t: (0, 0, S2(2)(t)), 'foreR': lambda t: (0, 0, S2(3, .15)(t))})
    up = lambda t: sm(0, .36, t) - sm(.42, .56, t); dn = lambda t: sm(.40, .56, t) - sm(.78, 1, t)
    s.clips['attack'] = (.85, {'body': lambda t: (0, 26 * up(t) - 26 * dn(t), 6 * up(t) - 12 * dn(t)), 'armR': lambda t: (0, 0, 75 * up(t) + 25 * dn(t)), 'foreR': lambda t: (0, 0, 40 * up(t) - 70 * dn(t)), 'armL': lambda t: (0, 0, -14 * up(t)), 'cape': lambda t: (0, 0, -8 * dn(t)), 'cape2': lambda t: (0, 0, 14 * up(t) - 26 * dn(t)), 'head': lambda t: (0, -14 * up(t) + 14 * dn(t), 0)})
    return s
