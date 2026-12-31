# عدّة نحت الوحوش: أشكال أساسية (بيضاوي، أنبوب منحنٍ، صفيحة) تلتحم التحامًا ناعمًا في جسم واحد،
# ثم تُستخرج شبكته وتُبسَّط، وتُرسم خامته نقطةً نقطة من ألوان الأشكال نفسها (فرو، قشور، ريش، عيون)، ويُحسب وزن كل عظمة، ويُكتب ملف GLB بحركاته.
# وتستطيع أن تطعّم الجسم بقطع من نماذج اللعبة الجاهزة (رأس، جناح) بخاماتها بعد إعادة تلوينها.
#   الفضاء: +X إلى الأمام (نحو الفريق)، +Y إلى أعلى، +Z جانبًا — وهو فضاء GLB نفسه.
import io, json, math, os, struct
import numpy as np
from scipy.ndimage import map_coordinates, distance_transform_edt
from skimage.measure import marching_cubes
from PIL import Image
import fast_simplification, xatlas

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
A = lambda *v: np.array(v, float)
unit = lambda v: np.asarray(v, float) / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-9)
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def rgb(c):
    if isinstance(c, str): return np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)]) / 255
    return np.asarray(c, float)
def mixc(a, b, t):
    t = np.asarray(t, float)[..., None] if np.ndim(t) else t
    return rgb(a) * (1 - t) + rgb(b) * t
def rot(rx=0, ry=0, rz=0):
    a, b, c = np.radians([rx, ry, rz]); ca, sa, cb, sb, cc, sc = np.cos(a), np.sin(a), np.cos(b), np.sin(b), np.cos(c), np.sin(c)
    return A([cc, -sc, 0], [sc, cc, 0], [0, 0, 1]) @ A([cb, 0, sb], [0, 1, 0], [-sb, 0, cb]) @ A([1, 0, 0], [0, ca, -sa], [0, sa, ca])

# ---------- noise ----------
_rs = np.random.RandomState(7); _V = _rs.rand(32, 32, 32)
def noise(P, s=1.0):
    q = np.asarray(P) / s; return map_coordinates(_V, q.T % 32, order=1, mode='grid-wrap')
def fbm(P, s=1.0): return (noise(P, s) * .55 + noise(P + 9.1, s / 2.1) * .3 + noise(P + 3.7, s / 4.3) * .15)
def cells(a, b):
    "hex-like scale pattern on a 2D coordinate: distance to the nearest centre (0 at the centre, 1 at the edge) and the centre's id"
    best = np.full(a.shape, 9.); idn = np.zeros(a.shape)
    row = np.floor(b)
    for dr in (-1, 0, 1, 2):
        r = row + dr; off = (r % 2) * .5; c = np.round(a - off) + off
        d = np.hypot((a - c), (b - r) * .85); m = d < best; best = np.where(m, d, best); idn = np.where(m, c * 7.3 + r * 3.1, idn)
    return best, idn

# ---------- primitives: f(P) -> d, u, v ----------
def ell(c, r, R=None):
    c, r = A(*c), A(*r); R = np.eye(3) if R is None else R; m = r.max() * 1.01
    ext = np.sqrt(((R * r) ** 2).sum(1))
    def f(P):
        q = (P - c) @ R; k0 = np.linalg.norm(q / r, axis=1); k1 = np.linalg.norm(q / r ** 2, axis=1) + 1e-9
        return k0 * (k0 - 1) / k1, q[:, 1] / r[1] * .5 + .5, np.arctan2(q[:, 2], q[:, 0]) / np.pi
    return f, c - ext, c + ext
def spline(pts, n=14):
    p = np.asarray(pts, float)
    if len(p) == 2: t = np.linspace(0, 1, n)[:, None]; return p[0] * (1 - t) + p[1] * t
    q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); out = []; m = len(p) - 1
    for s in np.linspace(0, m, n):
        i = min(int(s), m - 1); t = s - i; a, b, c, d = q[i:i + 4]
        out.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
    return np.array(out)
def tube(pts, rad, n=14, flat=None, up=(0, 1, 0)):
    "a round tube along a curve; rad: a number per point; flat=(direction, factor) thins it along a direction"
    C = spline(pts, n); rr = np.interp(np.linspace(0, 1, n), np.linspace(0, 1, len(rad)), rad); up = unit(A(*up))
    if flat is not None: fa, ff = unit(A(*flat[0])), flat[1]; W = np.eye(3) + (1 / ff - 1) * np.outer(fa, fa); Cw = C @ W
    else: ff = 1; W = None; Cw = C
    a, b = Cw[:-1], Cw[1:]; ab = b - a; L2 = (ab ** 2).sum(1) + 1e-9; R = max(rad)
    def f(P):
        q = P if W is None else P @ W; DD = np.empty((len(a), len(P)), np.float32); TT = np.empty_like(DD)
        for i in range(len(a)):
            w = q - a[i]; t = np.clip((w @ ab[i]) / L2[i], 0, 1); DD[i] = np.sqrt(((w - t[:, None] * ab[i]) ** 2).sum(1)) - (rr[i] * (1 - t) + rr[i + 1] * t); TT[i] = t
        seg = DD.argmin(0); k = np.arange(len(P)); best = DD[seg, k].astype(float); t0 = TT[seg, k]
        ww = np.exp(-(DD - best) / (.04 * R + .15)); u = ((np.arange(len(a))[:, None] + TT) * ww).sum(0) / ww.sum(0) / len(a)   # smooth along the bends, so stripes and scales do not break at the joints
        T = unit(C[seg + 1] - C[seg]); c = C[seg] + t0[:, None] * (C[seg + 1] - C[seg]); o = P - c
        U = unit(up - (T @ up)[:, None] * T); S = np.cross(T, U)
        return best * (1 if ff == 1 else max(ff, .5)), u, np.arctan2((o * S).sum(1), (o * U).sum(1)) / np.pi
    return f, C.min(0) - R, C.max(0) + R
def box(c, h, r=1, R=None):
    c, h = A(*c), A(*h) - r; R = np.eye(3) if R is None else R; ext = np.abs(R) @ (h + r)
    def f(P):
        q = (P - c) @ R; w = np.abs(q) - h; return np.linalg.norm(np.maximum(w, 0), axis=1) + np.minimum(w.max(1), 0) - r, q[:, 1] / (h[1] + r) * .5 + .5, q[:, 2] / (h[2] + r)
    return f, c - ext, c + ext
def ring(c, R0, r, axis=(0, 1, 0), sq=(1, 1)):
    "a torus round an axis; sq stretches its section (outward, along the axis)"
    c, ax = A(*c), unit(A(*axis))
    def f(P):
        q = P - c; h = q @ ax; e = np.linalg.norm(q - h[:, None] * ax, axis=1) - R0; k = np.hypot(e / sq[0], h / sq[1]); return (k - r) * min(sq), k, np.arctan2(q[:, 2], q[:, 0]) / np.pi
    m = R0 + r * max(sq); return f, c - m, c + m
def cut(prim, p, n):
    "keep the side of a plane that n points away from"
    f0, lo, hi = prim; p, n = A(*p), unit(A(*n))
    def f(P): d, u, v = f0(P); return np.maximum(d, (P - p) @ n), u, v
    return f, lo, hi
def shell(prim, th):
    f0, lo, hi = prim
    def f(P): d, u, v = f0(P); return np.abs(d) - th, u, v
    return f, lo - th, hi + th
def sheet(poly, th, bow=None):
    "a thin membrane through a grid of points poly[i][j] (skin of a wing), as a strip of flattened triangles; th its half thickness"
    G = np.asarray(poly, float); tri = []; uv = []
    ni, nj = G.shape[:2]
    for i in range(ni - 1):
        for j in range(nj - 1):
            q = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
            for t in ((0, 1, 2), (0, 2, 3)): tri.append([G[q[k]] for k in t]); uv.append([(q[k][0] / (ni - 1), q[k][1] / (nj - 1)) for k in t])
    T = np.array(tri); UV = np.array(uv)
    def f(P):
        best = np.full(len(P), 1e9); u = np.zeros(len(P)); v = np.zeros(len(P))
        for (a, b, c), w in zip(T, UV):
            m = ((P > np.min([a, b, c], 0) - 5) & (P < np.max([a, b, c], 0) + 5)).all(1)
            if not m.any(): continue
            p = P[m]; ab, ac = b - a, c - a; n = np.cross(ab, ac); nn = n @ n + 1e-9; ap = p - a
            l1 = (np.cross(ap, ac) @ n) / nn; l2 = (np.cross(ab, ap) @ n) / nn; l1 = np.clip(l1, 0, 1); l2 = np.clip(l2, 0, 1); s = np.maximum(l1 + l2, 1); l1 /= s; l2 /= s
            d = np.linalg.norm(ap - l1[:, None] * ab - l2[:, None] * ac, axis=1); idx = np.where(m)[0]; k = d < best[idx]; idx = idx[k]; best[idx] = d[k]
            q = (1 - l1 - l2)[k, None] * w[0] + l1[k, None] * w[1] + l2[k, None] * w[2]; u[idx] = q[:, 0]; v[idx] = q[:, 1]
        return best - th, u, v
    return f, G.reshape(-1, 3).min(0) - th, G.reshape(-1, 3).max(0) + th

# ---------- the sculpture ----------
class Buckets:
    "points sorted into coarse cells, so that a shape only looks at the points near it"
    def __init__(b, P, c=10.0):
        b.P, b.c = P, c; b.lo = P.min(0) - 1e-6; q = ((P - b.lo) / c).astype(int); b.n = q.max(0) + 1; k = (q[:, 0] * b.n[1] + q[:, 1]) * b.n[2] + q[:, 2]; b.o = np.argsort(k, kind='stable'); b.s = np.searchsorted(k[b.o], np.arange(b.n.prod() + 1))
    def near(b, lo, hi):
        a = np.floor((lo - b.lo) / b.c).astype(int).clip(0, b.n); e = (np.floor((hi - b.lo) / b.c).astype(int) + 1).clip(0, b.n)
        if (e <= a).any(): return np.zeros(0, int)
        r = [b.o[b.s[(x * b.n[1] + y) * b.n[2] + a[2]]:b.s[(x * b.n[1] + y) * b.n[2] + e[2]]] for x in range(a[0], e[0]) for y in range(a[1], e[1])]; i = np.concatenate(r)
        p = b.P[i]; return i[((p > lo) & (p < hi)).all(1)]
class Prim: pass
class Sculpt:
    def __init__(s): s.p = []; s.bones = {}; s.order = []; s.zones = {}; s.graft = []; s.clips = {}
    def bone(s, name, at, parent=None): s.bones[name] = (A(*at), parent); s.order.append(name)
    def zone(s, name, tris=4000, h=.8, size=512, ao=1.0, light=1.0):
        s.zones[name] = dict(tris=tris, h=h, size=size, ao=ao, light=light)
        if os.environ.get('FAST'): s.zones[name].update(size=size // 2, h=h * 1.25)
    def add(s, prim, col, bone='body', k=2.0, kc=None, zone='', op='+', wk=4.0):
        q = Prim(); q.f, q.lo, q.hi = prim; q.col, q.bone, q.k, q.kc, q.zone, q.op, q.wk = col, bone, k, min(k, 1.2) if kc is None else kc, zone, op, wk
        s.p.append(q); return q
    def ev(s, P, zone='', want='d', N=None, upto=None):
        P = np.asarray(P, float); d = np.full(len(P), 1e3); W = C = None
        if want == 'c': C = np.full((len(P), 3), .5)
        if want == 'w': W = np.zeros((len(P), len(s.order)))
        bk = Buckets(P) if len(P) > 4000 else None
        for q in s.p[:upto]:
            if q.zone != zone: continue
            m = q.k + 5; i = bk.near(q.lo - m, q.hi + m) if bk else np.where(((P > q.lo - m) & (P < q.hi + m)).all(1))[0]
            if not len(i): continue
            pp = P[i]; di, u, v = q.f(pp); d0 = d[i]
            if q.op == '-':
                h = np.clip(.5 - .5 * (d0 + di) / q.k, 0, 1); d[i] = d0 * (1 - h) - di * h + q.k * h * (1 - h); e = np.clip(.5 + .5 * (.35 - di) / .5, 0, 1)
                if want == 'c' and q.col is not None: C[i] = C[i] * (1 - e[:, None]) + s._col(q, pp, u, v, N, i) * e[:, None]
                continue
            h = np.clip(.5 + .5 * (d0 - di) / max(q.k, 1e-3), 0, 1); d[i] = d0 * (1 - h) + di * h - q.k * h * (1 - h)
            if want == 'c': e = np.clip(.5 + .5 * (d0 - di) / max(q.kc, .05), 0, 1)[:, None]; C[i] = C[i] * (1 - e) + s._col(q, pp, u, v, N, i) * e
            if want == 'w':
                e = np.clip(.5 + .5 * (d0 - di) / q.wk, 0, 1)[:, None]; w = np.zeros((len(i), len(s.order)))
                if isinstance(q.bone, str): w[:, s.order.index(q.bone)] = 1
                else:
                    us = [b[1] for b in q.bone]
                    for j, (bn, _) in enumerate(q.bone): w[:, s.order.index(bn)] += np.interp(u, us, [1 if t == j else 0 for t in range(len(us))])
                W[i] = W[i] * (1 - e) + w * e
        return d if want == 'd' else C if want == 'c' else W
    def _col(s, q, P, u, v, N, i):
        if callable(q.col): return np.clip(q.col(P, u, v, None if N is None else N[i]), 0, 1)
        return np.broadcast_to(rgb(q.col), P.shape)
    def grad(s, P, zone='', e=.35, **k):
        g = np.stack([s.ev(P + A(*o) * e, zone, **k) for o in ((1, -1, -1), (-1, -1, 1), (-1, 1, -1), (1, 1, 1))], 1)
        return unit(g @ np.array([[1, -1, -1], [-1, -1, 1], [-1, 1, -1], [1, 1, 1]], float))
    def snap(s, P, zone='', it=5, upto=None):
        P = np.asarray(P, float).copy()
        for _ in range(it): P -= s.ev(P, zone, upto=upto)[:, None] * s.grad(P, zone, upto=upto) * .9
        return P, s.grad(P, zone, upto=upto)
    def mesh(s, zone, o):
        ps = [q for q in s.p if q.zone == zone and q.op == '+']; h = o['h']; lo = np.min([q.lo for q in ps], 0) - 3 * h - 1; hi = np.max([q.hi for q in ps], 0) + 3 * h + 1
        n = np.ceil((hi - lo) / h).astype(int) + 1; F = np.full(n, 1e3, np.float32); ax = [lo[i] + np.arange(n[i]) * h for i in range(3)]
        for q in [q for q in s.p if q.zone == zone]:
            m = q.k + 3 * h; a = np.clip(np.floor((q.lo - m - lo) / h).astype(int), 0, n); b = np.clip(np.ceil((q.hi + m - lo) / h).astype(int) + 1, 0, n)
            if (b <= a).any(): continue
            G = np.stack(np.meshgrid(*[ax[i][a[i]:b[i]] for i in range(3)], indexing='ij'), -1); sh = G.shape[:3]; di = q.f(G.reshape(-1, 3))[0].reshape(sh)
            sl = tuple(slice(a[i], b[i]) for i in range(3)); d0 = F[sl]
            if q.op == '-': t = np.clip(.5 - .5 * (d0 + di) / q.k, 0, 1); F[sl] = d0 * (1 - t) - di * t + q.k * t * (1 - t)
            else: t = np.clip(.5 + .5 * (d0 - di) / max(q.k, 1e-3), 0, 1); F[sl] = d0 * (1 - t) + di * t - q.k * t * (1 - t)
        V, T, _, _ = marching_cubes(np.clip(F, -6, 6), 0, spacing=(h, h, h)); V += lo; T = np.ascontiguousarray(T[:, ::-1])
        # drop stray crumbs
        import scipy.sparse as sp; from scipy.sparse.csgraph import connected_components as cc
        g = sp.coo_matrix((np.ones(len(T) * 2), (np.r_[T[:, 0], T[:, 1]], np.r_[T[:, 1], T[:, 2]])), shape=(len(V),) * 2); _, lab = cc(g, False); cnt = np.bincount(lab[T[:, 0]], minlength=lab.max() + 1); T = T[cnt[lab[T[:, 0]]] > 40]
        if len(T) > o['tris']: 
            V, T = fast_simplification.simplify(np.ascontiguousarray((V - lo) / 100, np.float32), np.ascontiguousarray(T, np.int32), target_count=o['tris'], agg=5); V = V.astype(float) * 100 + lo
        V = V.astype(float); fn = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]])
        g = s.grad(V[T].mean(1), zone)
        if (fn * g).sum() < 0: T = np.ascontiguousarray(T[:, ::-1])
        return V, T, (F, lo, h)
    def bake(s, zone, o):
        V, T, (F, lo, h) = s.mesh(zone, o); N = s.grad(V, zone, e=.6)
        at = xatlas.Atlas(); at.add_mesh(V.astype(np.float32), T.astype(np.uint32), N.astype(np.float32)); co = xatlas.ChartOptions(); co.max_cost = 4; po = xatlas.PackOptions(); S = o['size']; po.resolution = S; po.padding = 3; po.bilinear = True; at.generate(co, po)
        vm, T, uv = at[0]; V, N = V[vm], N[vm]; T = T.astype(int)
        if at.atlas_count > 1: raise SystemExit('atlas split ' + zone)
        px = uv * S; B = np.zeros((S, S), int) - 1; L = np.zeros((S, S, 3))
        for ti, t in enumerate(T):   # rasterise every triangle into the picture
            p = px[t]; x0, y0 = np.floor(p.min(0) - .5).astype(int).clip(0, S - 1); x1, y1 = np.ceil(p.max(0) + .5).astype(int).clip(0, S - 1); X, Y = np.meshgrid(np.arange(x0, x1 + 1) + .5, np.arange(y0, y1 + 1) + .5)
            d = (p[1, 0] - p[0, 0]) * (p[2, 1] - p[0, 1]) - (p[2, 0] - p[0, 0]) * (p[1, 1] - p[0, 1])
            if abs(d) < 1e-9: continue
            b = ((X - p[0, 0]) * (p[2, 1] - p[0, 1]) - (p[2, 0] - p[0, 0]) * (Y - p[0, 1])) / d; c = ((p[1, 0] - p[0, 0]) * (Y - p[0, 1]) - (X - p[0, 0]) * (p[1, 1] - p[0, 1])) / d; m = (b > -.02) & (c > -.02) & (b + c < 1.02)
            yy, xx = np.where(m); B[yy + y0, xx + x0] = ti; L[yy + y0, xx + x0] = np.stack([1 - b - c, b, c], -1)[m]
        ys, xs = np.where(B >= 0); tt = T[B[ys, xs]]; l = L[ys, xs][:, :, None]; P = (V[tt] * l).sum(1); M = unit((N[tt] * l).sum(1))
        fld = lambda Q: map_coordinates(F, ((Q - lo) / h).T, order=1, mode='nearest'); K = np.array([[1, -1, -1], [-1, -1, 1], [-1, 1, -1], [1, 1, 1]], float)
        gd = lambda Q, e: unit(np.stack([fld(Q + k * e) for k in K], 1) @ K)
        for _ in range(2): P = P - np.clip(fld(P), -1.5, 1.5)[:, None] * gd(P, h * .6)
        n = gd(P, h * .6); C = s.ev(P, zone, 'c', N=n)
        # painted light: hollows darker, edges facing the sky lighter, the sculpture's fine relief put back into the picture
        ao = sum((r - np.clip(fld(P + n * r), 0, r)) / r * w for r, w in ((1.2, .3), (3, .3), (7, .25), (14, .2))); ao = 1 - np.clip(ao * o['ao'], 0, .75)
        rel = np.clip(((n - M) @ unit(A(.45, .8, .25))) * .55, -.22, .22); sky = (n[:, 1] * .5 + .5); g = 1 + o['light'] * (rel + (sky - .55) * .22); warm = np.stack([ao ** .8, ao ** .95, ao ** .88], 1)
        C = np.clip(C * warm * g[:, None], 0, 1)
        if not o.get('raw'): C = C ** .74; Y_ = C @ np.array([.3, .59, .11]); C = np.clip(Y_[:, None] + (C - Y_[:, None]) * .74, 0, 1)   # the game's grading darkens and saturates: the picture is painted lighter and calmer to meet it
        I = np.zeros((S, S, 3)); I[ys, xs] = C; m = B < 0; j = distance_transform_edt(m, return_distances=False, return_indices=True); I = I[tuple(j)]
        W = s.ev(V, zone, 'w')
        return dict(name='T_tex' + ('_' + zone if zone else ''), V=V, N=N, T=T, uv=uv, W=W, img=Image.fromarray((I * 255 + .5).astype(np.uint8)))
    def write(s, out, only=None):
        ms = [s.bake(z, o) for z, o in s.zones.items()] + s.graft; pack(out, ms, s.order, s.bones, s.clips); return ms

# ---------- pieces of the game's own painted models ----------
def load(name):
    b = open(os.path.join(ROOT, 'assets/models', name + '.glb'), 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + n]); B = b[28 + n:]
    def acc(i):
        a = J['accessors'][i]; v = J['bufferViews'][a['bufferView']]; dt = {5126: '<f4', 5123: '<u2', 5125: '<u4', 5121: 'u1'}[a['componentType']]; k = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}[a['type']]
        return np.frombuffer(B, dt, a['count'] * k, v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(-1, k) if k > 1 else np.frombuffer(B, dt, a['count'], v.get('byteOffset', 0) + a.get('byteOffset', 0))
    out = {}
    for m in J['meshes']:
        p = m['primitives'][0]; at = p['attributes']; mat = J['materials'][p['material']]; tx = mat['pbrMetallicRoughness'].get('baseColorTexture') or mat.get('emissiveTexture'); im = J['images'][J['textures'][tx['index']]['source']]; v = J['bufferViews'][im['bufferView']]
        out[m['name']] = dict(V=acc(at['POSITION']).astype(float), N=acc(at['NORMAL']).astype(float), uv=acc(at['TEXCOORD_0']).astype(float), T=acc(p['indices']).reshape(-1, 3).astype(int), img=Image.open(io.BytesIO(B[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']])).convert('RGB'))
    return out
def take(src, keep, at=lambda P: P, R=None, paint=None, name='T_tex_graft', w=None, size=1024, mirror=False):
    "the triangles whose corners all pass keep(P), moved by at(P), their picture repainted by paint(hsv-free rgb array), weights w(P) -> {bone: weight}"
    V, N, uv, T = src['V'], src['N'], src['uv'], src['T']; k = keep(V); T = T[k[T].all(1)]; u, inv = np.unique(T, return_inverse=True); T = inv.reshape(-1, 3); P, N, uv = V[u], N[u], uv[u]
    Q = at(P); e = .05
    # normals follow the move
    t1 = unit(np.cross(N, A(.3, .9, .2))); t2 = np.cross(N, t1); a = at(P + t1 * e) - Q; b = at(P + t2 * e) - Q; M = unit(np.cross(a, b))
    img = src['img'].resize((size, size), Image.LANCZOS); I = np.asarray(img, float) / 255
    B = np.zeros((size, size), bool)   # only the used part of the picture is kept
    from PIL import ImageDraw
    msk = Image.new('L', (size, size)); dr = ImageDraw.Draw(msk)
    for t in T: dr.polygon([tuple(x) for x in uv[t] * size], fill=255, outline=255)
    if paint: 
        Y, X = np.mgrid[0:size, 0:size]; I = np.clip(paint(I), 0, 1)
    B = distance_transform_edt(np.asarray(msk) == 0) > 4; I = np.where(B[..., None], I[~B].mean(0), I)
    fl = np.cross(Q[T[:, 1]] - Q[T[:, 0]], Q[T[:, 2]] - Q[T[:, 0]]); 
    if (fl * M[T[:, 0]]).sum() < 0: T = np.ascontiguousarray(T[:, ::-1])
    return dict(name=name, V=Q, N=M, T=T, uv=uv, W=w, P=P, img=Image.fromarray((I * 255 + .5).astype(np.uint8)))
def hsl(I):
    mx, mn = I.max(-1), I.min(-1); l = (mx + mn) / 2; d = mx - mn; s = np.where(d < 1e-6, 0, d / (1 - np.abs(2 * l - 1) + 1e-6)); r, g, b = I[..., 0], I[..., 1], I[..., 2]; dd = d + 1e-9
    h = np.where(mx == r, ((g - b) / dd) % 6, np.where(mx == g, (b - r) / dd + 2, (r - g) / dd + 4)) / 6; return h, np.clip(s, 0, 1), l
def unhsl(h, s, l):
    k = lambda n: (n + h * 12) % 12; a = s * np.minimum(l, 1 - l); f = lambda n: l - a * np.clip(np.minimum(k(n) - 3, 9 - k(n)), -1, 1); return np.stack([f(0), f(8), f(4)], -1)
def tint(hue, sat=1.0, dl=0.0, kl=1.0, keep=None, sat0=0.0):
    "repaint to one hue: saturation times sat plus sat0, lightness times kl plus dl; pixels keep(h,s,l) stay as painted"
    def p(I):
        h, s, l = hsl(I); o = unhsl(np.full_like(h, hue), np.clip(s * sat + sat0, 0, 1), np.clip(l * kl + dl, 0, 1))
        return o if keep is None else np.where(keep(h, s, l)[..., None], I, o)
    return p
def ramp(stops, keep=None, g=1.0):
    "repaint by lightness through colour stops [(l, '#hex'), ...]: a new painted palette on the same drawing"
    xs = [a for a, _ in stops]; cs = np.array([rgb(c) for _, c in stops])
    def p(I):
        h, s, l = hsl(I); q = l ** g; o = np.stack([np.interp(q, xs, cs[:, i]) for i in range(3)], -1)
        return o if keep is None else np.where(keep(h, s, l)[..., None], I, o)
    return p

# ---------- GLB ----------
def pack(out, meshes, order, bones, clips):
    buf = bytearray(); views = []; accs = []
    def put(a, typ, ct, target=None, mm=False):
        while len(buf) % 4: buf.append(0)
        o = len(buf); b = a.tobytes(); buf.extend(b); v = {'buffer': 0, 'byteOffset': o, 'byteLength': len(b)}
        if target: v['target'] = target
        views.append(v); c = {'bufferView': len(views) - 1, 'componentType': ct, 'count': len(a), 'type': typ}
        if mm: c['min'] = np.atleast_1d(a.min(0)).tolist(); c['max'] = np.atleast_1d(a.max(0)).tolist()
        accs.append(c); return len(accs) - 1
    J = dict(asset={'version': '2.0', 'generator': 'ayn-alwadi sculpt'}, scene=0, scenes=[{'nodes': []}], nodes=[], meshes=[], materials=[], textures=[], images=[], samplers=[{'magFilter': 9729, 'minFilter': 9987, 'wrapS': 33071, 'wrapT': 33071}], skins=[])
    for b in order:
        at, par = bones[b]; J['nodes'].append({'name': b, 'translation': (at - (bones[par][0] if par else 0)).tolist()})
    for i, b in enumerate(order):
        ch = [j for j, c in enumerate(order) if bones[c][1] == b]
        if ch: J['nodes'][i]['children'] = ch
    ibm = np.tile(np.eye(4, dtype=np.float32), (len(order), 1, 1)); 
    for i, b in enumerate(order): ibm[i, 3, :3] = -bones[b][0]
    J['skins'].append({'inverseBindMatrices': put(ibm.reshape(-1, 16), 'MAT4', 5126), 'joints': list(range(len(order)))})
    kids = [i for i, b in enumerate(order) if not bones[b][1]]
    for m in meshes:
        W = m['W']
        if callable(W): d = W(m['P']); W = np.zeros((len(m['V']), len(order))); 
        if m['W'] is not None and callable(m['W']):
            for bn, w in d.items(): W[:, order.index(bn)] += w
        W = np.asarray(W, float); idx = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, idx, 1)
        if idx.shape[1] < 4: idx = np.pad(idx, ((0, 0), (0, 4 - idx.shape[1]))); w = np.pad(w, ((0, 0), (0, 4 - w.shape[1])))
        w = w / (w.sum(1, keepdims=True) + 1e-9); idx = np.where(w > 0, idx, 0)
        at = {'POSITION': put(m['V'].astype('<f4'), 'VEC3', 5126, 34962, True), 'NORMAL': put(m['N'].astype('<f4'), 'VEC3', 5126, 34962), 'TEXCOORD_0': put(m['uv'].astype('<f4'), 'VEC2', 5126, 34962), 'JOINTS_0': put(idx.astype(np.uint8), 'VEC4', 5121, 34962), 'WEIGHTS_0': put(w.astype('<f4'), 'VEC4', 5126, 34962)}
        ix = put(m['T'].reshape(-1).astype('<u2' if len(m['V']) < 65535 else '<u4'), 'SCALAR', 5123 if len(m['V']) < 65535 else 5125, 34963)
        bio = io.BytesIO(); m['img'].save(bio, 'JPEG', quality=93, subsampling=0)
        while len(buf) % 4: buf.append(0)
        views.append({'buffer': 0, 'byteOffset': len(buf), 'byteLength': len(bio.getvalue())}); buf.extend(bio.getvalue()); J['images'].append({'bufferView': len(views) - 1, 'mimeType': 'image/jpeg'}); J['textures'].append({'sampler': 0, 'source': len(J['images']) - 1})
        J['materials'].append({'name': m['name'], 'pbrMetallicRoughness': {'baseColorTexture': {'index': len(J['textures']) - 1}, 'metallicFactor': 0, 'roughnessFactor': 1}, 'doubleSided': bool(m.get('two'))})
        J['meshes'].append({'name': m['name'], 'primitives': [{'attributes': at, 'indices': ix, 'material': len(J['materials']) - 1}]}); J['nodes'].append({'name': m['name'], 'mesh': len(J['meshes']) - 1, 'skin': 0}); kids.append(len(J['nodes']) - 1)
    J['nodes'].append({'name': 'rig', 'children': kids}); J['scenes'][0]['nodes'] = [len(J['nodes']) - 1]
    if clips: J['animations'] = []
    for cn, (dur, tr) in clips.items():
        K = max(9, int(dur * 9)); t = np.linspace(0, 1, K); an = {'name': cn, 'samplers': [], 'channels': []}; ti = put((t * dur).astype('<f4'), 'SCALAR', 5126, None, True)
        for bn, fn in tr.items():
            mv = bn.endswith('@'); b = bn.rstrip('@'); X = np.array([fn(x) for x in t], float); at, par = bones[b]
            if mv: a = put((X + (at - (bones[par][0] if par else 0))).astype('<f4'), 'VEC3', 5126)
            else:
                Q = []
                for r in X:
                    M = rot(*r); w = math.sqrt(max(0, 1 + M[0, 0] + M[1, 1] + M[2, 2])) / 2; Q.append([(M[2, 1] - M[1, 2]) / (4 * w), (M[0, 2] - M[2, 0]) / (4 * w), (M[1, 0] - M[0, 1]) / (4 * w), w])
                a = put(np.array(Q, '<f4'), 'VEC4', 5126)
            an['samplers'].append({'input': ti, 'output': a, 'interpolation': 'LINEAR'}); an['channels'].append({'sampler': len(an['samplers']) - 1, 'target': {'node': order.index(b), 'path': 'translation' if mv else 'rotation'}})
        J['animations'].append(an)
    J['accessors'], J['bufferViews'], J['buffers'] = accs, views, [{'byteLength': len(buf) + (-len(buf)) % 4}]
    js = json.dumps(J, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4); buf.extend(b'\0' * (-len(buf) % 4))
    open(out, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(buf)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(buf), b'BIN\0') + buf)
    print(os.path.basename(out), 'tris', [len(m['T']) for m in meshes], 'KB', (28 + len(js) + len(buf)) // 1024)

# ---------- shared painting ----------
S2 = lambda a, p=0, c=1: (lambda t: a * math.sin(2 * math.pi * (t * c + p)))   # a looping wave
def eyeball(s, c, r, look, iris='#f0b030', bone='head', zone='eye', pup=.30, iri=.68, slit=0, white='#fbf6ea', rim='#241812', up=(0, 1, 0), glow=0, lid=None, lidc='#555555', lidz='', tilt=0, sq=(1, 1, 1)):
    "an eye that looks along `look`, painted: iris darker on top, a slit or round pupil, two glints; lid: how far the upper lid closes (0..1), tilt: the angry slope"
    c = A(*c); L = unit(A(*look)); U = unit(A(*up) - (A(*up) @ L) * L); S = np.cross(L, U); r3 = r * A(*sq)
    def col(P, u, v, n):
        q = unit((P - c) / r3); a = q @ S; b = q @ U; f = q @ L; e = np.hypot(a, b) + np.where(f < 0, 2, 0); I = mixc(rgb(iris) * .55, np.clip(rgb(iris) * 1.25 + .06, 0, 1), sm(iri * .8, -iri * .9, b)); C = mixc(I, white, sm(iri - .02, iri + .03, e)); C = mixc(C, rim, sm(iri - .12, iri - .04, e) * sm(iri + .05, iri, e))
        pe = np.hypot(a / (1 - slit * .72), b / (1 + slit * .7)); C = mixc(C, '#140c0a', sm(pup + .03, pup - .03, pe)); C = mixc(C, white, 0) * (1 - .35 * sm(.1, .8, b))[:, None]
        side = 1 if S[0] > 0 else -1
        C = mixc(C, '#ffffff', sm(.19, .13, np.hypot(a - .22 * side, b - .30))); return mixc(C, '#ffffff', .8 * sm(.1, .06, np.hypot(a + .2 * side, b + .26)))
    s.add(ell(c, r3), col, bone, k=.1, zone=zone)
    if lid is not None:
        n = unit(U * math.cos(math.radians(tilt)) - S * math.sin(math.radians(tilt))); s.add(cut(ell(c - L * r * .06, r3 * 1.16), c + n * r * (1 - 2 * lid) * 1.0, -n), lidc, bone, k=.8, kc=.4, zone=lidz)   # the inner corner lower: a frown
def tuft(s, p, d, L, w, base, tip, bone, n=None, flat=.45, curl=.25, zone='', k=1.0, droop=0, mid=.42):
    "one lock of fur or a feather: from p along d, w wide, flattened against the surface normal n"
    p, d = A(*p), unit(A(*d)); n = A(0, 1, 0) if n is None else unit(A(*n)); a = p - d * L * .15; b = p + d * L * mid + n * L * curl * .45; c = p + d * L - n * L * curl * .25 + A(0, -droop * L, 0)
    B, Tp = rgb(base), rgb(tip); q = tube([a, b, b * .45 + c * .55 + n * L * curl * .1, c], [w * .8, w, w * .55, .3], n=9, flat=(n, flat) if flat else None)
    s.add(q, lambda P, u, v, N: mixc(B, Tp, sm(.15, 1, u)) * (1 - .12 * sm(.2, .9, u) * np.abs(np.sin(v * 7 + p[0])) ** 3)[:, None], bone, k=k, kc=.5, zone=zone)
def place(s, i0, R=None, t=(0, 0, 0), k=1.0):
    "move every shape added since index i0: turned by R, scaled by k, carried to t (a head built at the origin, set on its neck)"
    R = np.eye(3) if R is None else R; t = A(*t)
    for q in s.p[i0:]:
        f, col = q.f, q.col; q.f = lambda P, f=f: (lambda r: (r[0] * k, r[1], r[2]))(f((P - t) @ R / k)); C = np.array([[(q.lo, q.hi)[a][0], (q.lo, q.hi)[b][1], (q.lo, q.hi)[c][2]] for a in (0, 1) for b in (0, 1) for c in (0, 1)]) @ R.T * k + t; q.lo, q.hi = C.min(0), C.max(0); q.k *= k
        if callable(col): q.col = lambda P, u, v, n, col=col: col((P - t) @ R / k, u, v, None if n is None else n)
def grow(s, bones, c, k, move=(0, 0, 0)):
    "make a finished part (every shape moved by these bones) bigger round a point"
    c, mv = A(*c), A(*move)
    for q in s.p:
        b = q.bone if isinstance(q.bone, str) else q.bone[0][0]
        if b not in bones: continue
        f, col = q.f, q.col; q.f = lambda P, f=f: (lambda r: (r[0] * k, r[1], r[2]))(f(c + (P - c - mv) / k)); q.lo, q.hi = c + mv + (q.lo - c) * k, c + mv + (q.hi - c) * k
        if callable(col): q.col = lambda P, u, v, n, col=col: col(c + (P - c - mv) / k, u, v, n)
    for b in bones:
        if b in s.bones: s.bones[b] = (c + mv + (s.bones[b][0] - c) * k, s.bones[b][1])
def scatter(n, seed=1):
    "n well spread directions on a sphere"
    i = np.arange(n) + .5; ph = np.arccos(1 - 2 * i / n); th = np.pi * (1 + 5 ** .5) * i + seed; return np.stack([np.cos(th) * np.sin(ph), np.cos(ph), np.sin(th) * np.sin(ph)], 1)
