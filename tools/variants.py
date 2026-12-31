# يشتقّ من نماذج Tripo شخصيات جديدة: ولد وشاب بلا لحية (من man_kumma)، وبنت (من woman_tripo)، وعجوز محنية بعصا (من woman_mom).
# يعمل بعد arm_rig.py على النموذج الأصل وقبل face_sheet.py، ولا يحتاج Blender. مواضع الوجه بوحدات النموذج (x عرضًا، y ارتفاعًا، z للأمام).
#   python3 tools/variants.py kid_boy        يكتب assets/models/kid_boy.glb ويطبع مربعات الوجه لجدول FACES
import io, json, struct, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
SRC = {'kid_boy': 'man_kumma', 'young_man': 'man_kumma', 'kid_girl': 'woman_tripo', 'old_woman': 'woman_mom'}
key = sys.argv[1]; src = SRC[key]
CT = {5121: np.uint8, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
class Glb:
    def __init__(s, name):
        raw = open(f'assets/models/{name}.glb', 'rb').read(); n = struct.unpack('<I', raw[12:16])[0]; s.J = json.loads(raw[20:20 + n]); s.B = bytearray(raw[28 + n:])
    def acc(s, i):
        a = s.J['accessors'][i]; v = s.J['bufferViews'][a['bufferView']]
        return np.frombuffer(bytes(s.B), CT[a['componentType']], a['count'] * NC[a['type']], v.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(a['count'], -1).copy()
    def push(s, d, target=None):
        while len(s.B) % 4: s.B.append(0)
        s.J['bufferViews'].append({'buffer': 0, 'byteOffset': len(s.B), 'byteLength': len(d), **({'target': target} if target else {})}); s.B.extend(d); return len(s.J['bufferViews']) - 1
    def put(s, a, typ, ct, target=None, mm=False):
        d = {'bufferView': s.push(a.astype(CT[ct]).tobytes(), target), 'componentType': ct, 'count': len(a), 'type': typ}
        if mm: d['min'] = a.min(0).astype(float).tolist(); d['max'] = a.max(0).astype(float).tolist()
        s.J['accessors'].append(d); return len(s.J['accessors']) - 1
    def save(s, name):
        while len(s.B) % 4: s.B.append(0)
        s.J['buffers'][0]['byteLength'] = len(s.B); js = json.dumps(s.J, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
        open(f'assets/models/{name}.glb', 'wb').write(b'glTF' + struct.pack('<II', 2, 28 + len(js) + len(s.B)) + struct.pack('<I', len(js)) + b'JSON' + js + struct.pack('<I', len(s.B)) + b'BIN\0' + bytes(s.B))
G = Glb(src); J = G.J; nodes = J['nodes']; skin = J['skins'][0]
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
names = [nodes[i]['name'] for i in skin['joints']]; jid = {x: i for i, x in enumerate(names)}
W = {x: np.linalg.inv(m) for x, m in zip(names, G.acc(skin['inverseBindMatrices']).reshape(-1, 4, 4).transpose(0, 2, 1).astype(float))}; JP = {x: W[x][:3, 3].copy() for x in names}
class Part: pass
parts = {}
for m in J['meshes']:
    p = Part(); p.at = m['primitives'][0]['attributes']; p.prim = m['primitives'][0]; p.P = G.acc(p.at['POSITION']).astype(float); p.N = G.acc(p.at['NORMAL']).astype(float); p.U = G.acc(p.at['TEXCOORD_0']).astype(float); p.I = G.acc(p.prim['indices']).reshape(-1, 3).astype(int)
    wt = G.acc(p.at['WEIGHTS_0']).astype(float); wt /= wt.sum(1, keepdims=True); p.F = np.zeros((len(p.P), len(names))); np.add.at(p.F, (np.arange(len(p.P))[:, None], G.acc(p.at['JOINTS_0'])), wt); parts[m['name']] = p
body = parts['Body']; man = src == 'man_kumma'

# ================================================ the shape of the face
def warp(f):   # moves places on the head, all parts alike
    for nm, p in parts.items(): f(p, nm)
def weld(p):
    _, inv = np.unique((p.P * 200).round().astype(int), axis=0, return_inverse=True); return inv.reshape(-1)
def shell(p, zone, sample, sig, thin=1.0, bump=0):
    """lays the vertices of a zone on one smooth skin, learnt from the outer surface at the sampled ones: a round star-shaped surface seen from inside the head"""
    c = np.array([0, 31., 1.4]); d = p.P - c; r0 = np.linalg.norm(d, axis=1); d = d / r0[:, None]; si = np.where(sample > 0)[0]; ds, rs, ws = d[si], r0[si] * np.where(sample[si] == 2, thin, 1), np.ones(len(si))
    near = ds @ ds.T; top_ = np.where(near > .995, rs[None], 0).max(1); ws[rs < top_ * .95] = 0; ws /= (near > .99).sum(1)   # inner layers and crowded spots do not count
    def rad(q): w = np.exp((q @ ds.T - 1) / sig ** 2) * ws + 1e-12; return (w * rs).sum(1) / w.sum(1)
    zi = np.where(zone > 0)[0]; q = d[zi]; R_ = rad(q); t1 = np.cross(q, [0, 1, 0]); t1 /= np.linalg.norm(t1, axis=1, keepdims=True) + 1e-9; t2 = np.cross(q, t1); e = .04; un = lambda v: v / np.linalg.norm(v, axis=1, keepdims=True)
    N = un(q - t1 * ((rad(un(q + t1 * e)) - rad(un(q - t1 * e))) / (2 * e) / R_)[:, None] - t2 * ((rad(un(q + t2 * e)) - rad(un(q - t2 * e))) / (2 * e) / R_)[:, None])
    inner = r0[zi] < R_ * .9; R_ = R_ + (bump(p.P[zi]) if bump else 0); R_ = np.where(inner, R_ * .985, R_); w = zone[zi][:, None]; p.P[zi] = p.P[zi] * (1 - w) + (c + q * R_[:, None]) * w; p.N[zi] = un(p.N[zi] * (1 - w) + N * w)
    # where layers folded over (the lip, the beard's rim) the pieces now facing inward are dropped: another layer covers the same place
    fn = np.cross(p.P[p.I[:, 1]] - p.P[p.I[:, 0]], p.P[p.I[:, 2]] - p.P[p.I[:, 0]]); out = ((p.P[p.I].mean(1) - c) * fn).sum(1); p.I = p.I[~((zone[p.I] > .35).all(1) & (out <= 1e-9))]
im0 = J['images'][J['textures'][J['materials'][body.prim['material']]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]; v0 = J['bufferViews'][im0['bufferView']]
t0 = np.asarray(Image.open(io.BytesIO(bytes(G.B[v0.get('byteOffset', 0):][:v0['byteLength']]))).convert('L'))
def move(a, b, on):   # hands triangles of one part over to another, with their corners
    v, ix = np.unique(a.I[on], return_inverse=True); b.I = np.vstack([b.I, ix.reshape(-1, 3) + len(b.P)]); a.I = a.I[~on]
    for k in 'PNUF': setattr(b, k, np.vstack([getattr(b, k), getattr(a, k)[v]]))
if not man:   # the scarf takes the look's colour, the face and the dark lining do not: the line between them runs along the gold trim
    rgb = np.asarray(Image.open(io.BytesIO(bytes(G.B[v0.get('byteOffset', 0):][:v0['byteLength']]))).convert('RGB')).astype(int); scarf = parts['Scarf']
    def look(p, k=((1 / 3, 1 / 3),)):
        k = np.array([(a, b, 1 - a - b) for a, b in k]); u = np.einsum('kc,tcd->tkd', k, p.U[p.I]).reshape(-1, 2) % 1; c = np.einsum('kc,tcd->tkd', k, p.P[p.I]).reshape(-1, 3); r, g, b = rgb[(u[:, 1] * (rgb.shape[0] - 1)).astype(int), (u[:, 0] * (rgb.shape[1] - 1)).astype(int)].T
        return c, np.hypot(c[:, 0], c[:, 1] - 33), np.arctan2(c[:, 0], c[:, 1] - 33), (r > 150) & (g > 105) & (b < 110), (r > 150) & (b > 105) & (r > b + 20), (r < 80) & (g < 80)
    up = lambda c: (c[:, 1] > 30) & (c[:, 2] > 1); fine = [(a / 12, b / 12) for a in range(13) for b in range(13 - a)]; A, B = look(body), look(scarf); gr, ga = [], []
    for q in (look(body, fine), look(scarf, fine)): g_ = q[3] & up(q[0]) & (np.hypot(np.abs(q[0][:, 0]) - 3.1, q[0][:, 1] - 33.2) > 2.9); gr.append(q[1][g_]); ga.append(q[2][g_])   # the trim, without the irises
    gr, ga = np.concatenate(gr), np.concatenate(ga); tt = np.linspace(-2, 2, 81); ring = np.array([np.median(gr[np.abs(ga - t) < .05]) if (np.abs(ga - t) < .05).sum() > 20 else np.nan for t in tt]); ok_ = ~np.isnan(ring); ring = np.interp(tt, tt[ok_], ring[ok_]); ring = np.array([np.median(ring[max(0, i - 2):i + 3]) for i in range(81)]); ring = np.where(np.abs(tt) < .6, np.maximum(ring, ring[::-1]), ring); rg = lambda t: np.interp(t, tt, ring)
    s_in = up(B[0]) & (np.abs(B[2]) < 1.9) & (B[1] < rg(B[2]) + .05) | (B[4] & (B[0][:, 1] > 25) & (B[0][:, 2] > 1)); b_out = up(A[0]) & (np.abs(A[2]) < 1.9) & A[5] & (A[1] > rg(A[2]) + .15)
    print('trim', np.round(rg(np.linspace(-2, 2, 9)), 1), 'to the face', s_in.sum(), 'to the scarf', b_out.sum()); move(body, scarf, b_out); move(scarf, body, np.concatenate([s_in, np.zeros(b_out.sum(), bool)]))
vl = t0[(body.U[:, 1] % 1 * (t0.shape[0] - 1)).astype(int), (body.U[:, 0] % 1 * (t0.shape[1] - 1)).astype(int)]   # how light each vertex is
P0 = {nm: p.P.copy() for nm, p in parts.items()}
if man:
    p = body; x_, y_, z_ = p.P.T; a_ = np.abs(x_); neck = (y_ < 29.2) & (z_ < 1.2 + (y_ - 26.6) * .0) | ((y_ < 28.4) & (z_ < 2.1) & (a_ < 2.2)); zone = sm(32.3, 31.6, y_) * sm(.7, 1.5, z_) * (y_ > 26.7) * ~neck
    zone = np.where((a_ < 1.7) & (y_ > 31.35), 0, zone); lips = (a_ < 3.0) & (y_ > 28.7) & (y_ < 31.8); nose = (a_ < 1.7) & (z_ > 5.6) & (y_ > 31)
    smp = np.where((y_ > 26.7) & (y_ < 34) & (z_ > 1.2) & ~neck & ~lips & ~nose & ~((y_ > 31.9) & (a_ > 1) & (a_ < 5) & (z_ > 4.2)), np.where(y_ < 31.6, 2, 1), 0)
    shell(p, zone, smp, .24, .955, lambda q: .3 * np.exp(-(q[:, 0] / 1.9) ** 2 - ((q[:, 1] - 30.1) / 1.1) ** 2))
    if key == 'kid_boy':   # a child's eyebrows: the same ones, drawn together to half their height
        w = (z_ > 2) * (a_ < 5.6) * sm(34.75, 35.3, y_) * sm(37.6, 36.5, y_) * sm(5.6, 4.9, a_); p.P[:, 1] -= (p.P[:, 1] - 35.5) * .45 * w; p.P[:, 1] += .5 * sm(3.4, .9, a_) * w; p.P[:, 2] -= .12 * w * (vl < 110)
if key == 'kid_boy':
    def f(p, nm):
        if nm != 'Body': return
        q = p.P; on = q[:, 1] > 26.6; k = on * sm(1.7, .9, np.abs(q[:, 0])) * sm(30.7, 31.4, q[:, 1]) * sm(34.6, 33.4, q[:, 1]) * (q[:, 2] > 5.2); q[:, 2] -= (q[:, 2] - 5.35) * k * .55; q[:, 0] *= 1 - .15 * k   # a small nose
        low = on * sm(29.5, 27.2, q[:, 1]) * (q[:, 2] > 1); q[:, 1] += low * .75; ch = on * np.exp(-((q[:, 1] - 30.4) / 1.6) ** 2) * (q[:, 2] > .8) * (np.abs(q[:, 0]) > 2); q[:, 0] += np.sign(q[:, 0]) * .32 * ch
    warp(f)
def eyes(cx, cy, r, kx, ky):
    def f(p, nm):
        if nm in ('Hat', 'Blink', 'Mouth'): return
        for s in (1, -1):
            d = p.P[:, :2] - [cx * s, cy]; w = sm(r, r * .55, np.hypot(d[:, 0], d[:, 1])) * (p.P[:, 2] > 2); p.P[:, 0] += d[:, 0] * (kx - 1) * w; p.P[:, 1] += d[:, 1] * (ky - 1) * w
    warp(f)
if key == 'kid_boy': eyes(2.75, 33.5, 2.9, 1.16, 1.2)
if key == 'young_man': eyes(2.75, 33.5, 2.8, 1.04, 1.08)
if key == 'old_woman': eyes(3.2, 33.2, 3.4, .92, .84)
# ================================================ the picture: every texel of the head knows its place on the figure
ti = J['textures'][J['materials'][body.prim['material']]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']; bv = J['bufferViews'][J['images'][ti]['bufferView']]
tex = np.asarray(Image.open(io.BytesIO(bytes(G.B[bv.get('byteOffset', 0):][:bv['byteLength']]))).convert('RGB'), np.float32).copy(); H_, W_ = tex.shape[:2]
pos = np.full((H_, W_, 3), np.nan, np.float32); pos1 = pos.copy(); nz = np.zeros((H_, W_), np.float32); used = np.zeros((H_, W_), bool); inside = used.copy()
for nm, p in parts.items():
    if nm in ('Blink', 'Mouth'): continue
    face = nm == 'Body' or (nm == 'Scarf' and not man)
    for t in p.I:
        q = p.U[t] * [W_, H_]; x0, y0 = np.floor(q.min(0) - 2).astype(int); x1, y1 = np.ceil(q.max(0) + 2).astype(int)
        if x1 - x0 > W_ / 2 or y1 - y0 > H_ / 2: continue
        (ax, ay), (bx, by), (cx, cy) = q; det = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy)
        if abs(det) < 1e-9: continue
        X, Y = np.meshgrid(np.arange(x0, x1) + .5, np.arange(y0, y1) + .5); l0 = ((by - cy) * (X - cx) + (cx - bx) * (Y - cy)) / det; l1 = ((cy - ay) * (X - cx) + (ax - cx) * (Y - cy)) / det; l2 = 1 - l0 - l1
        size = max(np.ptp(q[:, 0]), np.ptp(q[:, 1]), 1); e = 1.6 / size; ok = (l0 > -e) & (l1 > -e) & (l2 > -e); core = (l0 > -.01) & (l1 > -.01) & (l2 > -.01)
        yy, xx = Y.astype(int) % H_, X.astype(int) % W_; used[yy[ok], xx[ok]] = True; inside[yy[core], xx[core]] = True
        O = P0[nm]
        if not face or O[t, 1].max() < 25: continue
        put = ok & (core | np.isnan(pos[yy, xx, 0])); v = l0[..., None] * O[t[0]] + l1[..., None] * O[t[1]] + l2[..., None] * O[t[2]]; v1 = l0[..., None] * p.P[t[0]] + l1[..., None] * p.P[t[1]] + l2[..., None] * p.P[t[2]]; n_ = np.cross(p.P[t[1]] - p.P[t[0]], p.P[t[2]] - p.P[t[0]])
        pos[yy[put], xx[put]] = v[put]; pos1[yy[put], xx[put]] = v1[put]; nz[yy[put], xx[put]] = n_[2] / (np.linalg.norm(n_) + 1e-9)
x, y, z = pos[..., 0], pos[..., 1], pos[..., 2]; has = ~np.isnan(x); A = np.abs(x); lum = tex @ [.3, .59, .11]
# the skin's own colour as a smooth function of the place on the face, learnt from the clean skin round it
clean = has & (((z > 2.2) & (y > 31.6) & (y < 37.6) & (lum > 135) & (tex[..., 0] - tex[..., 2] > 50)) if man else ((z > 4) & (y > 27) & (y < 38) & (lum > 150) & (tex[..., 0] - tex[..., 2] > 35) & (tex[..., 0] - tex[..., 2] < 130)))
def basis(x, y, z): Y = np.clip((y - 33) / 6, -1, 1); return np.stack([np.ones_like(x), x * x / 25, Y, Y * Y, np.clip(z, 0, 7) / 7], -1)
C_ = np.linalg.lstsq(basis(x[clean], y[clean], z[clean]), tex[clean], rcond=None)[0]; mean = np.median(tex[clean], 0)
skinfit = np.where(has[..., None], basis(np.nan_to_num(x), np.nan_to_num(y), np.nan_to_num(z)) @ C_, 0); skinfit = mean + np.clip(skinfit - mean, -26, 20); FX, FY, FZ = np.nan_to_num(pos1[..., 0]), np.nan_to_num(pos1[..., 1]), np.nan_to_num(pos1[..., 2])
if man:   # below the cheeks there is only beard to learn from: the cheek's own colour goes on down, a touch deeper under the jaw
    ck = np.median(tex[clean & (y < 33.2) & (z > 2.5) & (A > 2)], 0); fh = np.median(tex[clean & (y > 36.4)], 0); skinfit = np.where((y < 33)[..., None], ck * (1 - .10 * sm(29.5, 26.8, np.nan_to_num(y)))[..., None], np.where((y > 34.6)[..., None], fh, skinfit))
def cover(w, c=None): global tex; w = np.clip(w, 0, 1)[..., None]; tex = tex * (1 - w) + (skinfit if c is None else np.array(c, np.float32)) * w
# strokes and shapes drawn on a front view of the face, then carried back to the picture; 40 dots a unit
R = 40; CX, CY = 9 * R, 42 * R
def front(draw, blur=0):
    im = Image.new('L', (18 * R, 18 * R), 0); draw(ImageDraw.Draw(im)); im = im.filter(ImageFilter.GaussianBlur(blur * R)) if blur else im.filter(ImageFilter.GaussianBlur(1)); a = np.asarray(im, np.float32) / 255
    i = np.clip(np.nan_to_num(CY - FY * R), 0, 18 * R - 1).astype(int); j = np.clip(np.nan_to_num(CX + FX * R), 0, 18 * R - 1).astype(int); return np.where(has & (FZ > 2.5) & ((nz > .02) | man), a[i, j], 0)
P2 = lambda pts: [(CX + a * R, CY - b * R) for a, b in pts]
def curve(a, b, c, n=24): t = np.linspace(0, 1, n)[:, None]; return ((1 - t) ** 2 * np.array(a, float) + 2 * t * (1 - t) * np.array(b, float) + t * t * np.array(c, float)).tolist()
def stroke(d, pts, w0, w1=None):   # a line that swells in the middle and thins out at its ends
    w1 = w0 * .25 if w1 is None else w1; n = len(pts)
    for i in range(n * 6 - 6):
        f = i / (n * 6 - 7); k = f * (n - 1); q = min(int(k), n - 2); a = np.array(pts[q]) * (1 - k + q) + np.array(pts[q + 1]) * (k - q); r = (w1 + (w0 - w1) * np.sin(np.pi * f) ** .7) / 2 * R; u, v = CX + a[0] * R, CY - a[1] * R; d.ellipse([u - r, v - r, u + r, v + r], fill=255)

def smile(open_, y0, w, drop):   # y0 the corners, w the half width
    if open_:
        top = curve((-w, y0), (0, y0 - .5), (w, y0)); lo = curve((w, y0), (0, y0 - drop * 2), (-w, y0)); cover(front(lambda d: d.polygon(P2(top + lo), fill=255)), (92, 30, 28))
        cover(front(lambda d: d.polygon(P2(curve((-w * .7, y0 - .17), (0, y0 - .5), (w * .7, y0 - .17)) + curve((w * .64, y0 - .42), (0, y0 - .92), (-w * .64, y0 - .42))), fill=255)), (250, 246, 240))
        cover(front(lambda d: d.ellipse([CX - w * .5 * R, CY - (y0 - drop * .62) * R, CX + w * .5 * R, CY - (y0 - drop * 1.02) * R], fill=255), .05) * front(lambda d: d.polygon(P2(top + lo), fill=255)), (214, 96, 92)); cover(front(lambda d: stroke(d, top, .13)) * .8, (96, 40, 32))
    else:
        mid = curve((-w, y0), (0, y0 - drop), (w, y0)); cover(front(lambda d: d.polygon(P2(mid + curve((w * .8, y0 - drop * .3), (0, y0 - drop * 2.6), (-w * .8, y0 - drop * .3))), fill=255), .1) * .55, (196, 104, 88)); cover(front(lambda d: d.polygon(P2(mid + curve((w * .8, y0), (0, y0 + drop * .7), (-w * .8, y0))), fill=255), .08) * .35, (180, 92, 76)); cover(front(lambda d: stroke(d, mid, .17)), (92, 42, 34))
if man:
    # ---- the beard and moustache: painted over with skin
    zone = has & (z > .75) & (y > 26.6); lim = 31.75 + .25 * np.clip(z - 2, 0, 1)
    cover(np.where(zone, sm(lim + .55, lim + .1, y) * np.where(A < 3.2, 1, sm(.75, 1.1, z)) * np.where(z < 2, sm(32.5, 32.1, y - 1.2 * (z - 1.4) + .5), 1), 0))
    cover(np.where(has & (A < 3) & (y > 30.9) & (y < 32.4) & (z > 4.5) & (lum < 135), 1, 0))
if key == 'kid_boy':
    smile(True, 30.35, 1.35, 1.0)
if key == 'young_man': smile(False, 30.15, 1.75, .3)
if man: cover(front(lambda d: [d.ellipse([CX + (s * 3.5 - .95) * R, CY - 31.9 * R, CX + (s * 3.5 + .95) * R, CY - 30.5 * R], fill=255) for s in (1, -1)], .45) * (.5 if key == 'kid_boy' else .22), (236, 120, 92))
if key == 'old_woman':
    cover(np.where(has & (z > 5) & (A < 1.1) & (y > 31.4) & (y < 38.2), .85 * sm(1.1, .6, A) * sm(31.4, 32.4, y), 0))   # the light streak down the forehead
    brow = has & (z > 3) & (y > 35.15) & (y < 36.75 - .32 * np.clip(A - 2.6, 0, 9)) & (A > 1.2) & (A < 4.9) & (lum < 150) & (tex.max(-1) - tex.min(-1) < 110); tex[brow] = tex[brow] * .25 + np.array([176, 168, 160]) * .75
    tex = np.where((has & (z > 3.4) & (lum > 95) & (tex[..., 0] - tex[..., 2] > 22) & (tex[..., 0] - tex[..., 2] < 140))[..., None], tex * np.array([.95, .9, .86], np.float32), tex)
    L = []   # wrinkles: [curve, width, strength]
    for i, (yy, ww) in enumerate([(36.95, 2.6), (37.5, 3.0), (38.05, 2.5)]): L.append((curve((-ww, yy - .12), (0, yy + .28), (ww, yy - .12)), .13, .75))
    for s in (1, -1):
        L += [(curve((s * 1.15, 30.9), (s * 2.5, 30.6), (s * 2.95, 28.9)), .2, 1), (curve((s * 1.5, 31.75), (s * 3.0, 30.75), (s * 4.5, 31.75)), .16, .8), (curve((s * 2.0, 31.25), (s * 3.2, 30.45), (s * 4.3, 31.05)), .1, .55), (curve((s * 2.2, 28.3), (s * 2.65, 27.9), (s * 2.5, 27.3)), .13, .7),
              (curve((s * 5.0, 33.1), (s * 5.4, 33.3), (s * 5.8, 33.7)), .11, .75), (curve((s * 5.0, 32.6), (s * 5.45, 32.5), (s * 5.9, 32.5)), .11, .75), (curve((s * 4.9, 32.1), (s * 5.3, 31.7), (s * 5.7, 31.4)), .11, .7), (curve((s * .35, 34.9), (s * .5, 35.5), (s * .42, 36.1)), .12, .6), (curve((s * 3.9, 30.2), (s * 4.5, 29.4), (s * 4.3, 28.6)), .11, .5)]
    for c, w, k in L: cover(front(lambda d: stroke(d, c, w), .035) * k, (150, 86, 62))
    for s in (1, -1): cover(front(lambda d: stroke(d, curve((s * 1.5, 30.5), (s * 2.9, 30.1), (s * 3.3, 28.9)), .5), .2) * .3, (172, 104, 78))

# where the features lie on the face sheet (512 wide), for FACES in src/gl/faces.js
b = parts['Blink']; fu, fv = np.polyfit(b.P[:, 0], b.U[:, 0], 1), np.polyfit(b.P[:, 1], b.U[:, 1], 1); pxl = lambda a: (round((fu[0] * a[0] + fu[1]) * 512), round((fv[0] * a[1] + fv[1]) * 512))
FB = {'kid_boy': ([(1.0, 35.2, 5.15, 31.7)], (-1.7, 30.75, 1.7, 28.9), [(.8, 36.4, 4.95, 34.95)]), 'young_man': ([(.95, 35.0, 4.95, 31.9)], (-2.0, 30.6, 2.0, 29.2), [(.8, 36.6, 4.95, 34.75)]), 'old_woman': ([(1.35, 34.9, 5.7, 31.7)], (-2.3, 30.1, 2.3, 28.3), [(1.6, 36.6, 5.2, 35.4)])}.get(key)
if FB:
    bx = lambda q: [*pxl(q[:2]), *pxl(q[2:])]; two = lambda q: [bx((-q[2], q[1], -q[0], q[3])), bx(q)]; print(json.dumps({key: {'e': two(FB[0][0]), 'm': bx(FB[1]), 'b': two(FB[2][0])}}))

# the colours run on a little past every island's edge, or the old ones would show as thin lines along the seams
fr = inside.copy(); lost = ~inside
for _ in range(5):
    q = np.pad(tex * fr[..., None], ((1, 1), (1, 1), (0, 0))); k = np.pad(fr.astype(np.float32), 1); a = sum(q[i:i + H_, j:j + W_] for i in range(3) for j in range(3)); n = sum(k[i:i + H_, j:j + W_] for i in range(3) for j in range(3)); g = lost & ~fr & (n > 0); tex[g] = a[g] / n[g][:, None]; fr = fr | g

# ================================================ the build: each vertex goes with the bones it hangs on
ARM = {s: [f'{q}.{s}' for q in ('upperarm', 'forearm', 'hand')] for s in 'LR'}; T = {}   # bone: function(points, normals)
if key == 'old_woman':
    # the spine bows from the waist, the head stays level and comes forward with it
    ys = np.linspace(0, 45, 901); th = .74 * sm(8.5, 17, ys) * sm(27.5, 22.5, ys); cz, cy = np.concatenate([[0], np.cumsum(np.sin(th[:-1])) * .05]), np.concatenate([[0], np.cumsum(np.cos(th[:-1])) * .05])
    def bow(p, n=None):
        a = np.interp(p[:, 1], ys, th); o = np.stack([p[:, 0], np.interp(p[:, 1], ys, cy) - np.sin(a) * p[:, 2], np.interp(p[:, 1], ys, cz) + np.cos(a) * p[:, 2]], 1)
        if n is None: return o
        return o, np.stack([n[:, 0], n[:, 1] * np.cos(a) - n[:, 2] * np.sin(a), n[:, 1] * np.sin(a) + n[:, 2] * np.cos(a)], 1)
    top = bow(np.array([[0, 28., 0]]))[0] - [0, 28, 0]
    def rigid(c, ang, to):
        k, s = np.cos(ang), np.sin(ang); M = np.array([[1, 0, 0], [0, k, -s], [0, s, k]]); return lambda p, n=None: (p - c) @ M.T + to if n is None else ((p - c) @ M.T + to, n @ M.T)
    for q in names: T[q] = bow
    T['head'] = lambda p, n=None: p + top if n is None else (p + top, n)
    for s, a in (('L', -.12), ('R', -.95)):
        c = JP[f'upperarm.{s}']; to = bow(c[None])[0]
        for q in ARM[s]: T[q] = rigid(c, a, to)
elif key in ('kid_boy', 'kid_girl', 'young_man'):
    S_, hs = {'kid_boy': ((.76, .66, .78), .92), 'kid_girl': ((.76, .68, .78), .9), 'young_man': ((.93, .98, .93), .97)}[key]; S_ = np.array(S_); hj = JP['head']
    def bodyT(p, n=None):
        if n is None: return p * S_
        q = n / S_; return p * S_, q / (np.linalg.norm(q, axis=1, keepdims=True) + 1e-9)
    headT = lambda p, n=None: (p - hj) * hs + hj * S_ if n is None else ((p - hj) * hs + hj * S_, n)
    for q in names: T[q] = bodyT
    T['head'] = headT
for nm, p in parts.items():
    if nm == 'Body':   # the chin and jaw belong to the head alone
        o = P0[nm]; f_ = (o[:, 1] > (26.7 if man else 23.6 if key == 'kid_girl' else 26.1)) & ((o[:, 2] > 2.6) | (man & (o[:, 1] > 28.4) & (o[:, 2] > 1.3))) & (o[:, 1] < 40); p.F[f_] = 0; p.F[f_, jid['head']] = 1
        if key == 'kid_boy': nk = ~f_ & (o[:, 1] > 25.8) & (o[:, 1] < 29.2) & (np.abs(o[:, 0]) < 2.6) & (o[:, 2] < 2.7) & (o[:, 2] > -2.2); h_ = sm(27.4, 28.8, o[nk, 1]); p.F[nk] = 0; p.F[nk, jid['head']] = h_; p.F[nk, jid['neck']] = 1 - h_
    if nm == 'Scarf':   # the scarf's rim lies on the face and holds bits of its skin: near the jaw it goes with the head too
        o = P0[nm]; b_ = P0['Body']; b_ = b_[(b_[:, 1] > (23.6 if key == 'kid_girl' else 26.1)) & (b_[:, 2] > 2.6) & (b_[:, 1] < 40)]; near = np.where((o[:, 2] > 1.5) & (o[:, 1] > 22) & (o[:, 1] < 34))[0]
        dd = np.array([np.sqrt(((b_ - o[i]) ** 2).sum(1).min()) for i in near]); k_ = sm(1.3, .35, dd)[:, None]; p.F[near] *= 1 - k_; p.F[near, jid['head']] += k_[:, 0]
        if key == 'old_woman': rim = np.zeros(len(o)); rim[near] = k_[:, 0]
    P, N = np.zeros_like(p.P), np.zeros_like(p.N)
    for i, q in enumerate(names):
        w = p.F[:, i]; on = w > 1e-4
        if on.any(): a, n_ = T[q](p.P[on], p.N[on]); P[on] += a * w[on, None]; N[on] += n_ * w[on, None]
    if key == 'old_woman' and nm == 'Scarf': a, n_ = bow(p.P, p.N); k_ = rim[:, None]; P = a * (1 - k_) + (p.P + top) * k_; N = n_ * (1 - k_) + p.N * k_; P *= p.F.sum(1, keepdims=True)
    p.P = P / p.F.sum(1, keepdims=True); p.N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-9)
for q in names: W[q][:3, 3] = T[q](JP[q][None])[0]
if key == 'old_woman':   # the hand on the cane keeps still, as the old man's does
    for p in parts.values():
        for q in ARM['R']: p.F[:, jid['chest']] += p.F[:, jid[q]]; p.F[:, jid[q]] = 0
    old = Glb('oldman'); cm = next(m for m in old.J['meshes'] if m['name'] == 'Cane')['primitives'][0]; a = {k: old.acc(cm['attributes'][k]).astype(float) for k in ('POSITION', 'NORMAL', 'TEXCOORD_0')}
    im = old.J['images'][old.J['textures'][old.J['materials'][cm['material']]['pbrMetallicRoughness']['baseColorTexture']['index']]['source']]; v = old.J['bufferViews'][im['bufferView']]; ot = np.asarray(Image.open(io.BytesIO(bytes(old.B[v.get('byteOffset', 0):][:v['byteLength']]))).convert('RGB'))
    P, uv = a['POSITION'], a['TEXCOORD_0']; col = ot[(uv[:, 1] % 1 * (ot.shape[0] - 1)).astype(int), (uv[:, 0] % 1 * (ot.shape[1] - 1)).astype(int)]
    hand = parts['Body']; hw = np.abs(hand.P[:, 0] - W['hand.R'][0, 3]) < 3; h = W['hand.R'][:3, 3]; topc = P[P[:, 1] > P[:, 1].max() - 3].mean(0); fit = (h[1] + .1) / P[:, 1].max(); print('hand', h.round(2), 'cane', P[:, 1].max().round(2), 'x', fit.round(2))
    P = (P - [topc[0], 0, topc[2]]) * [1, fit, 1] + [h[0] - .2, 0, h[2] + .9]
    # the cane's colours by height, in an unused corner of the picture
    ph, pw = 48, 6; free = np.argwhere(np.lib.stride_tricks.sliding_window_view(used, (ph + 4, pw + 4)).max((2, 3)) == 0); assert len(free), 'no free corner'; fy, fx = free[0] + 2; k = np.clip((P[:, 1] / P[:, 1].max() * (ph - 1)), 0, ph - 1)
    for r in range(ph): near = np.argsort(np.abs(k - r))[:14]; tex[fy + r - (2 if r == 0 else 0):fy + r + (3 if r == ph - 1 else 1), fx - 2:fx + pw + 2] = np.median(col[near], 0)
    c = Part(); c.P, c.N, c.I = P, a['NORMAL'], old.acc(cm['indices']).reshape(-1, 3).astype(int); c.U = np.stack([np.full(len(P), (fx + pw / 2) / W_), (fy + k + .5) / H_], 1); c.F = np.zeros((len(P), len(names))); c.F[:, jid['hips']] = 1
    c.prim = {'attributes': {}, 'indices': 0, 'material': body.prim['material']}; c.at = c.prim['attributes']; parts['Cane'] = c; J['meshes'].append({'name': 'Cane', 'primitives': [c.prim]})
    bi = next(i for i, nd in enumerate(nodes) if nd.get('mesh') is not None and J['meshes'][nd['mesh']]['name'] == 'Body'); nodes.append({**{k_: v_ for k_, v_ in nodes[bi].items() if k_ != 'children'}, 'name': 'Cane', 'mesh': len(J['meshes']) - 1}); ni = len(nodes) - 1
    for o in nodes + J['scenes']:
        for kk in ('children', 'nodes'):
            if bi in o.get(kk, []): o[kk].append(ni)

# ================================================ written back
par = {c: nd['name'] for nd in nodes for c in nd.get('children', [])}; old_t = {}
for i in skin['joints']:
    nd = nodes[i]; p_ = par.get(i); M = np.linalg.inv(W[p_]) @ W[nd['name']] if p_ in W else W[nd['name']]
    if p_ in W: old_t[nd['name']] = nd.get('translation', [0, 0, 0]); nd['translation'] = M[:3, 3].tolist()
ky = W['hips'][1, 3] / JP['hips'][1]
for an in J['animations']:   # only the hips travel in the clips; every other bone keeps its new place
    keep = []
    for c in an['channels']:
        b_, path = nodes[c['target']['node']].get('name'), c['target']['path']
        if path == 'rotation': keep.append(c)
        elif path == 'translation' and b_ == 'hips':
            s = an['samplers'][c['sampler']]; k = G.acc(s['output']); s['output'] = G.put(k * [1, 1, ky] if abs(old_t['hips'][2]) > abs(old_t['hips'][1]) else k * [1, ky, 1], 'VEC3', 5126); keep.append(c)
    an['channels'] = keep
skin['inverseBindMatrices'] = G.put(np.stack([np.linalg.inv(W[q]).T.reshape(-1) for q in names]), 'MAT4', 5126)
for p in parts.values():
    o = np.argsort(-p.F, 1)[:, :4]; w = np.take_along_axis(p.F, o, 1); w /= w.sum(1, keepdims=True); o[w == 0] = 0
    p.at.update(POSITION=G.put(p.P, 'VEC3', 5126, 34962, True), NORMAL=G.put(p.N, 'VEC3', 5126, 34962), TEXCOORD_0=G.put(p.U, 'VEC2', 5126, 34962), JOINTS_0=G.put(o, 'VEC4', 5121, 34962), WEIGHTS_0=G.put(w, 'VEC4', 5126, 34962)); p.prim['indices'] = G.put(p.I.reshape(-1), 'SCALAR', 5125, 34963)
buf = io.BytesIO(); Image.fromarray(tex.clip(0, 255).astype(np.uint8)).save(buf, 'JPEG', quality=93, subsampling=0); J['images'][ti] = {'name': key, 'mimeType': 'image/jpeg', 'bufferView': G.push(buf.getvalue())}
# what nothing uses any more is left out of the file
live = [a for p in J['meshes'] for a in [p['primitives'][0]['indices'], *p['primitives'][0]['attributes'].values()]] + [s[k] for an in J['animations'] for s in (an['samplers'][c['sampler']] for c in an['channels']) for k in ('input', 'output')] + [skin['inverseBindMatrices']]
for an in J['animations']:
    ns = [an['samplers'][c['sampler']] for c in an['channels']]; an['samplers'] = [dict(s) for s in ns]
    for i, c in enumerate(an['channels']): c['sampler'] = i
live = sorted(set(live)); amap = {a: i for i, a in enumerate(live)}; J['accessors'] = [J['accessors'][a] for a in live]
for m in J['meshes']:
    q = m['primitives'][0]; q['indices'] = amap[q['indices']]; q['attributes'] = {k: amap[v] for k, v in q['attributes'].items()}
for an in J['animations']:
    for s in an['samplers']: s['input'], s['output'] = amap[s['input']], amap[s['output']]
skin['inverseBindMatrices'] = amap[skin['inverseBindMatrices']]
vs = sorted({a['bufferView'] for a in J['accessors']} | {i['bufferView'] for i in J['images']}); nb = bytearray(); nv = []; vmap = {}
for i in vs:
    v = J['bufferViews'][i]
    while len(nb) % 4: nb.append(0)
    o = v.get('byteOffset', 0); vmap[i] = len(nv); nv.append({**v, 'byteOffset': len(nb)}); nb.extend(G.B[o:o + v['byteLength']])
J['bufferViews'] = nv; G.B = nb
for a in J['accessors'] + J['images']: a['bufferView'] = vmap[a['bufferView']]
G.save(key); print(key, 'from', src, 'height', round(max(p.P[:, 1].max() for p in parts.values()), 1), len(G.B) // 1024, 'KB')
