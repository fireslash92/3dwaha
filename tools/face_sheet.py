# لوحة تعابير الوجه لنماذج Tripo: يستبدل رقعتي Blink وMouth بشبكة واحدة FaceFx فوق الوجه كله، وصورتها نصفان:
# الوجه كما هو على اليسار، والجلد وحده بلا عينين ولا فم ولا حاجبين على اليمين. اللعبة تمزج بينهما وتحرّك
# الحواجب والجفون والشفايف بنعومة (src/gl/faces.js). لا يحتاج Blender: يقرأ assets/models/<اسم>.glb ويكتبه في مكانه.
#   python3 tools/face_sheet.py nasser_tunic [OUTDIR للمعاينة فقط]
import json, struct, sys, io
import numpy as np
from PIL import Image
key = sys.argv[1]; prev = sys.argv[2] if len(sys.argv) > 2 else None
path = f'assets/models/{key}.glb'; raw = open(path, 'rb').read()
n = struct.unpack('<I', raw[12:16])[0]; J = json.loads(raw[20:20 + n]); B = bytearray(raw[28 + n:])
CT = {5121: np.uint8, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}
def acc(i):
    a = J['accessors'][i]; bv = J['bufferViews'][a['bufferView']]; assert 'byteStride' not in bv or bv['byteStride'] == np.dtype(CT[a['componentType']]).itemsize * NC[a['type']]
    d = np.frombuffer(bytes(B), CT[a['componentType']], a['count'] * NC[a['type']], bv.get('byteOffset', 0) + a.get('byteOffset', 0))
    return d.reshape(a['count'], -1) if NC[a['type']] > 1 else d
def image(prim):
    t = J['materials'][prim['material']]['pbrMetallicRoughness']['baseColorTexture']['index']; bv = J['bufferViews'][J['images'][J['textures'][t]['source']]['bufferView']]; o = bv.get('byteOffset', 0)
    return Image.open(io.BytesIO(bytes(B[o:o + bv['byteLength']])))
F = json.loads(open('src/gl/faces.js').read().split('/*json*/')[1].split('/*end*/')[0])[key]
mesh = {m['name']: m for m in J['meshes']}
assert 'Blink' in mesh, 'already done, or not a textured model: re-import it first'
bp = mesh['Blink']['primitives'][0]; P, U = acc(bp['attributes']['POSITION']), acc(bp['attributes']['TEXCOORD_0'])
# the face window: how the old patches' picture lay over the face
fu = np.polyfit(P[:, 0], U[:, 0], 1); fv = np.polyfit(P[:, 1], U[:, 1], 1)
px = lambda p: np.stack([fu[0] * p[:, 0] + fu[1], fv[0] * p[:, 1] + fv[1]], 1)
S = 1024; dep = np.full((S, S), -1e9, np.float32); col = np.zeros((S, S, 3), np.float32); hit = np.zeros((S, S), bool); nrm = np.zeros((S, S, 3), np.float32)
for name, m in mesh.items():
    if name not in ('Body', 'Scarf', 'Robe'): continue   # the skin only: a hat or scarf in front of it hides the overlay by itself
    for pr in m['primitives']:
        if 'baseColorTexture' not in J['materials'][pr['material']].get('pbrMetallicRoughness', {}): continue
        p, nn, uv, ix = acc(pr['attributes']['POSITION']), acc(pr['attributes']['NORMAL']), acc(pr['attributes']['TEXCOORD_0']), acc(pr['indices']).reshape(-1, 3)
        tx = np.asarray(image(pr).convert('RGB'), np.float32); H, W = tx.shape[:2]; q = px(p) * S
        if name != 'Body':   # but dark lashes and eyebrows were cut off with the scarf: the pieces of it lying on the features belong to the face
            m3 = q[ix] / S * 512; ix = ix[np.any([((m3[..., 0] > b[0] - 6) & (m3[..., 0] < b[2] + 6) & (m3[..., 1] > b[1] - 6) & (m3[..., 1] < b[3] + 6)).all(1) for b in F['e'] + [F['m']] + (F['b'] or [])], 0)]
        for t in ix:
            a, b, c = q[t]; x0, x1 = int(max(0, min(a[0], b[0], c[0]))), int(min(S - 1, max(a[0], b[0], c[0]) + 1)); y0, y1 = int(max(0, min(a[1], b[1], c[1]))), int(min(S - 1, max(a[1], b[1], c[1]) + 1))
            if x0 >= x1 or y0 >= y1: continue
            det = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
            if abs(det) < 1e-9: continue
            Y, X = np.mgrid[y0:y1 + 1, x0:x1 + 1]; X = X + .5; Y = Y + .5
            l0 = ((b[1] - c[1]) * (X - c[0]) + (c[0] - b[0]) * (Y - c[1])) / det; l1 = ((c[1] - a[1]) * (X - c[0]) + (a[0] - c[0]) * (Y - c[1])) / det; l2 = 1 - l0 - l1
            z = l0 * p[t[0], 2] + l1 * p[t[1], 2] + l2 * p[t[2], 2]; ok = (l0 >= -1e-4) & (l1 >= -1e-4) & (l2 >= -1e-4) & (z > dep[y0:y1 + 1, x0:x1 + 1])
            if not ok.any(): continue
            u = (l0 * uv[t[0], 0] + l1 * uv[t[1], 0] + l2 * uv[t[2], 0])[ok] % 1; v = (l0 * uv[t[0], 1] + l1 * uv[t[1], 1] + l2 * uv[t[2], 1])[ok] % 1
            fx, fy = u * W - .5, v * H - .5; i, j = np.floor(fx).astype(int), np.floor(fy).astype(int); du, dv = (fx - i)[:, None], (fy - j)[:, None]
            g = lambda jj, ii: tx[jj % H, ii % W]
            cc = (g(j, i) * (1 - du) + g(j, i + 1) * du) * (1 - dv) + (g(j + 1, i) * (1 - du) + g(j + 1, i + 1) * du) * dv
            dep[y0:y1 + 1, x0:x1 + 1][ok] = z[ok]; col[y0:y1 + 1, x0:x1 + 1][ok] = cc; hit[y0:y1 + 1, x0:x1 + 1][ok] = True; nrm[y0:y1 + 1, x0:x1 + 1][ok] = (l0[ok][:, None] * nn[t[0]] + l1[ok][:, None] * nn[t[1]] + l2[ok][:, None] * nn[t[2]])
front = Image.fromarray(col.clip(0, 255).astype(np.uint8)).resize((512, 512), Image.LANCZOS)
HIT = hit.reshape(512, 2, 512, 2).all((1, 3))
# the bare face: eyes, mouth and eyebrows taken out, and the hole filled from the skin round it, as a stretched cloth would cover it
def bare(im):
    c = np.asarray(im, np.float32).copy(); yy, xx = np.mgrid[0:512, 0:512]; M = np.zeros((512, 512), bool)
    for x0, y0, x1, y1 in F['e'] + [F['m']] + (F['b'] or []): M |= np.abs((xx - (x0 + x1) / 2) / ((x1 - x0) / 2 + 5)) ** 3.5 + np.abs((yy - (y0 + y1) / 2) / ((y1 - y0) / 2 + 5)) ** 3.5 < 1
    # dark lines (hair, lashes, a scarf's edge) touching the hole must not run into it: only the skin's own colours feed the fill
    skin = np.median(c[(~M) & HIT & (np.abs(c - SK).sum(2) < 90)], 0); odd = (np.abs(c - skin).sum(2) > 150) & ~M
    if F.get('w'): odd &= yy < F['m'][1] - 12   # a white beard: the mouth is covered with whiskers, not skin
    # round the eyes, grey hair and a scarf's gold are kept out as well: they are told from skin by their hue
    d = np.maximum(c.max(2) - c.min(2), 1); hue = (c[..., 1] - c[..., 2]) / d; sh = (skin[1] - skin[2]) / (skin[0] - skin[2]); odd |= ((c[..., 0] - c[..., 2] < .5 * (skin[0] - skin[2])) | (hue > sh + .16)) & ~M & (yy < F['m'][1] - 12)
    for _ in range(3): q = np.pad(odd, 1); odd = q[1:-1, 1:-1] | q[:-2, 1:-1] | q[2:, 1:-1] | q[1:-1, :-2] | q[1:-1, 2:]   # and the soft edge round them
    w = (HIT & ~M & ~odd).astype(np.float32); lv = [(c * w[..., None], w)]
    while lv[-1][0].shape[0] > 4: q, k = lv[-1]; g = lambda a: a[::2, ::2] + a[1::2, ::2] + a[::2, 1::2] + a[1::2, 1::2]; lv.append((g(q), g(k)))
    x = lv[-1][0] / np.maximum(lv[-1][1], 1e-6)[..., None]
    for q, k in reversed(lv):
        if x.shape[0] != q.shape[0]: x = x.repeat(2, 0).repeat(2, 1)
        kn = k > 0; val = q / np.maximum(k, 1e-6)[..., None]
        for _ in range(60):
            x = np.where(kn[..., None], val, x); pd = np.pad(x, ((1, 1), (1, 1), (0, 0)), 'edge'); x = np.where(kn[..., None], val, (pd[:-2, 1:-1] + pd[2:, 1:-1] + pd[1:-1, :-2] + pd[1:-1, 2:]) / 4)
    return Image.fromarray(np.where((M | ~HIT)[..., None], x, c).clip(0, 255).astype(np.uint8)), M, Image.fromarray(np.where(HIT[..., None], c, x).clip(0, 255).astype(np.uint8))
(ex0, ey0, ex1, ey1), (rx0, _, _, _) = F['e']; SK = np.median(np.asarray(front, np.float32)[ey1 - 10:ey1 + 30, ex1 + 20:rx0 - 20].reshape(-1, 3), 0)
shut, MASK, front = bare(front)
sheet = Image.new('RGB', (1024, 512)); sheet.paste(front, (0, 0)); sheet.paste(shut, (512, 0))
if prev: sheet.save(f'{prev}/{key}_sheet.png'); print(key, 'window x', -fu[1] / fu[0], (1 - fu[1]) / fu[0], 'y', (1 - fv[1]) / fv[0], -fv[1] / fv[0]); sys.exit()

# the overlay's mesh: an even net laid over the front of the face, only where features move, with the body's own normals, all on the head bone.
# each knot takes the frontmost height round it, so an eye rim cannot poke through; cells where the skin ends or breaks are left out
B4 = [(*b, 0) for b in F['e']] + [(*F['m'], 1)] + [(*b, 2) for b in F['b'] or []]; ST = 6; N = 512 // ST + 1; LIFT = .1
want = np.zeros((N, N), bool); g = np.arange(N) * ST; GX, GY = np.meshgrid(g, g)
for x0, y0, x1, y1, kind in B4:
    up, dn = (22 if kind == 2 else 13), (y1 - y0) * .3 + 14 if kind == 1 else 13; want |= (GX > x0 - 13 - ST) & (GX < x1 + 13) & (GY > y0 - up - ST) & (GY < y1 + dn)
gz = np.full((N, N), -1e9); gn = np.zeros((N, N, 3)); ok = np.zeros((N, N), bool)
for j in range(N):
    for i in range(N):
        y0, y1, x0, x1 = max(0, j * ST * 2 - 7), j * ST * 2 + 8, max(0, i * ST * 2 - 7), i * ST * 2 + 8; h = hit[y0:y1, x0:x1]
        if h.size and h.mean() > .5: gz[j, i] = dep[y0:y1, x0:x1][h].max(); q = nrm[y0:y1, x0:x1][h].mean(0); gn[j, i] = q / np.linalg.norm(q); ok[j, i] = True
for _ in range(5):   # the lashes' own steep faces would catch the rim light: the net keeps only the face's broad curve
    q, k = np.pad(gn, ((1, 1), (1, 1), (0, 0))), np.pad(ok, 1); q = sum(q[a:a + N, b:b + N] for a in range(3) for b in range(3)); gn = np.where(ok[..., None], q / np.maximum(np.linalg.norm(q, axis=2, keepdims=True), 1e-9), gn)
tri, vid = [], {}
def knot(j, i):
    if (j, i) not in vid: vid[(j, i)] = len(vid)
    return vid[(j, i)]
for j in range(N - 1):
    for i in range(N - 1):
        c4 = gz[j:j + 2, i:i + 2]
        if not want[j, i] or not ok[j:j + 2, i:i + 2].all() or c4.max() - c4.min() > 3: continue
        a, b_, c, d = knot(j, i), knot(j, i + 1), knot(j + 1, i), knot(j + 1, i + 1); tri += [[a, c, b_], [b_, c, d]]
K = np.array(list(vid)); keep = tri; idx = np.array(tri).reshape(-1).astype(np.uint16); vu = np.stack([K[:, 1] * ST / 512, K[:, 0] * ST / 512], 1).clip(0, 1).astype(np.float32)
vp = np.stack([(K[:, 1] * ST / 512 - fu[1]) / fu[0], (K[:, 0] * ST / 512 - fv[1]) / fv[0], gz[K[:, 0], K[:, 1]] + LIFT], 1).astype(np.float32); vn = gn[K[:, 0], K[:, 1]].astype(np.float32)
bj = acc(bp['attributes']['JOINTS_0'])[0]; bw = acc(bp['attributes']['WEIGHTS_0'])[0]; print('head joint', bj, bw)
def push(d, target=None):
    while len(B) % 4: B.append(0)
    J['bufferViews'].append({'buffer': 0, 'byteOffset': len(B), 'byteLength': len(d), **({'target': target} if target else {})}); B.extend(d); return len(J['bufferViews']) - 1
def put(a, typ, ct, target=34962, mm=False):
    d = {'bufferView': push(a.tobytes(), target), 'componentType': ct, 'count': len(a), 'type': typ}
    if mm: d['min'] = a.min(0).tolist(); d['max'] = a.max(0).tolist()
    J['accessors'].append(d); return len(J['accessors']) - 1
buf = io.BytesIO(); sheet.save(buf, 'PNG'); J['images'].append({'name': key + '_face_sheet', 'mimeType': 'image/png', 'bufferView': push(buf.getvalue())}); J['textures'].append({**J['textures'][0], 'source': len(J['images']) - 1})
J['materials'].append({'name': 'FaceFx', 'doubleSided': False, 'pbrMetallicRoughness': {'baseColorTexture': {'index': len(J['textures']) - 1}, 'metallicFactor': 0, 'roughnessFactor': .8}})
J0 = np.repeat(bj[None].astype(np.uint8), len(vp), 0); W0 = np.repeat(np.array([[1, 0, 0, 0]], np.float32), len(vp), 0); J0[:] = [bj[int(np.argmax(bw))], 0, 0, 0]
mi = J['meshes'].index(mesh['Blink'])
J['meshes'][mi] = {'name': 'FaceFx', 'primitives': [{'attributes': {'POSITION': put(vp, 'VEC3', 5126, mm=True), 'NORMAL': put(vn, 'VEC3', 5126), 'TEXCOORD_0': put(vu, 'VEC2', 5126), 'JOINTS_0': put(J0, 'VEC4', 5121), 'WEIGHTS_0': put(W0, 'VEC4', 5126)}, 'indices': put(idx, 'SCALAR', 5123, 34963), 'material': len(J['materials']) - 1}]}
mo = J['meshes'].index(mesh['Mouth'])
for k, nd in enumerate(J['nodes']):
    if nd.get('mesh') == mi: nd['name'] = 'FaceFx'
    if nd.get('mesh') == mo:
        del nd['mesh']; nd.pop('skin', None)
        for o in J['nodes'] + J['scenes']:
            for kk in ('children', 'nodes'):
                if k in o.get(kk, []): o[kk].remove(k)
                if kk in o and not o[kk]: del o[kk]
while len(B) % 4: B.append(0)
J['buffers'][0]['byteLength'] = len(B); js = json.dumps(J, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
open(path, 'wb').write(b'glTF' + struct.pack('<II', 2, 28 + len(js) + len(B)) + struct.pack('<I', len(js)) + b'JSON' + js + struct.pack('<I', len(B)) + b'BIN\0' + bytes(B))
print(key, 'FaceFx', len(keep), 'triangles')
