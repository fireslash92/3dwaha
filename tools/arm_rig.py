# ربط أذرع نماذج Tripo: جاءت الأكمام واليدان ثابتتين مع الجسم، فيوزّع هذا السكربت أوزانها على عظام الكتف والكوع واليد
# وينقل المفاصل إلى أماكنها في كل نموذج، فتتحرك اليدان في الكلام والمشي وحمل الأغراض. لا يحتاج Blender.
#   python3 tools/arm_rig.py man_kumma
import json, struct, sys
import numpy as np
# A = the armpit, T = the top of the shoulder's seam, h = the body's half width at the hem (all [x, y] from the front, left side);
# S, E, H = shoulder, elbow and wrist joints; sides = the arms that are free to move; m = how soft the seam is
CFG = {
    'man_kumma': dict(A=(4.5, 19.6), T=(4.3, 24), h=7.4, S=(5.2, 22.3, -.2), E=(7.3, 18.9, 0), H=(8.6, 16.6, .4)),
    'man_massar': dict(A=(4.5, 19.6), T=(4.3, 24), h=7.4, S=(5.2, 22.3, -.2), E=(7.3, 18.9, 0), H=(8.6, 16.6, .4)),
    'woman_mom': dict(A=(4.4, 20.5), T=(4.4, 24), h=9.1, S=(5.0, 20.3, .4), E=(7.0, 17.2, .4), H=(8.3, 15.0, .5), low=3.1),
    'woman_tripo': dict(A=(4.3, 19.5), T=(4.3, 23), h=9.2, S=(5.0, 19.0, .4), E=(6.9, 16.0, .4), H=(8.2, 13.8, .5), low=3.2),
    'oldman': dict(A=(5.0, 18.5), T=(5.2, 25), h=11.5, S=(6.2, 21.8, 1.0), E=(7.6, 17.6, -.2), H=(9.0, 14.0, -1.0), sides=('L',)),
}
key = sys.argv[1]; C = CFG[key]; path = f'assets/models/{key}.glb'; raw = open(path, 'rb').read()
n = struct.unpack('<I', raw[12:16])[0]; J = json.loads(raw[20:20 + n]); B = bytearray(raw[28 + n:])
CT = {5121: np.uint8, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}; NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}
def acc(i):
    a = J['accessors'][i]; bv = J['bufferViews'][a['bufferView']]
    return np.frombuffer(bytes(B), CT[a['componentType']], a['count'] * NC[a['type']], bv.get('byteOffset', 0) + a.get('byteOffset', 0)).reshape(a['count'], -1)
def put(a, typ, ct, target=None):
    while len(B) % 4: B.append(0)
    d = a.tobytes(); J['bufferViews'].append({'buffer': 0, 'byteOffset': len(B), 'byteLength': len(d), **({'target': target} if target else {})}); B.extend(d)
    J['accessors'].append({'bufferView': len(J['bufferViews']) - 1, 'componentType': ct, 'count': len(a), 'type': typ}); return len(J['accessors']) - 1
sm = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
skin = J['skins'][0]; nodes = J['nodes']; names = [nodes[i]['name'] for i in skin['joints']]; jid = {x: i for i, x in enumerate(names)}
IB = acc(skin['inverseBindMatrices']).reshape(-1, 4, 4).transpose(0, 2, 1).astype(np.float64); W = {x: np.linalg.inv(IB[i]) for x, i in jid.items()}
assert abs(W['upperarm.L'][0, 3] - C['S'][0]) > 1e-3, 'already done'

# ---- the joints: moved to where this figure's shoulder, elbow and wrist are, their directions kept
for s, sx in (('L', 1), ('R', -1)):
    for b, p in (('upperarm', 'S'), ('forearm', 'E'), ('hand', 'H')): W[f'{b}.{s}'][:3, 3] = [C[p][0] * sx, C[p][1], C[p][2]]
par = {c: nd['name'] for nd in nodes for c in nd.get('children', [])}
moved = [f'{b}.{s}' for s in 'LR' for b in ('upperarm', 'forearm', 'hand')]
for i, nd in enumerate(nodes):
    if nd.get('name') in moved: L = np.linalg.inv(W[par[i]]) @ W[nd['name']]; nd['translation'] = L[:3, 3].tolist()
for an in J.get('animations', []):   # a clip's own copy of these joints' places would pull them back
    an['channels'] = [c for c in an['channels'] if not (c['target']['path'] == 'translation' and nodes[c['target']['node']].get('name') in moved)]
skin['inverseBindMatrices'] = put(np.stack([np.linalg.inv(W[x]).T for x in names]).astype(np.float32), 'MAT4', 5126)

# ---- the weights
(ax, ay), (tx, ty) = C['A'], C['T']; S, E, H = (np.array(C[k], float) for k in 'SEH'); done = 0
for m in J['meshes']:
    if m['name'] not in ('Body', 'Robe'): continue
    at = m['primitives'][0]['attributes']; P = acc(at['POSITION']).astype(float); Jn = acc(at['JOINTS_0']); Wt = acc(at['WEIGHTS_0']).astype(float); Wt /= Wt.sum(1, keepdims=True)
    F = np.zeros((len(P), len(names))); np.add.at(F, (np.arange(len(P))[:, None], Jn), Wt)
    for s, sx in (('L', 1), ('R', -1)):
        if s not in C.get('sides', 'LR'): continue
        x, y = P[:, 0] * sx, P[:, 1]; low = y < ay
        # the seam: down the body's side below the armpit (sharp), up through the shoulder above it (soft)
        sep = np.where(low, ax + (C['h'] - ax) * (ay - y) / ay, ax + (tx - ax) * (y - ay) / (ty - ay)); soft = np.where(low, .25 + .9 * np.clip(1 - (ay - y) / 2, 0, 1), 1.5)
        a = sm(-soft * .6, soft, x - sep) * (y > H[1] - C.get('low', 6.5)) * (1 - sm(ty, ty + 1.2, y))
        q = P * [sx, 1, 1]; ax1 = (H - S) / np.linalg.norm(H - S); t = (q - S) @ ax1; te, th = (E - S) @ ax1, (H - S) @ ax1
        f, h = sm(te - 1.3, te + 1.3, t), sm(th - .8, th + .6, t); F *= (1 - a)[:, None]
        for b, w in (('upperarm', 1 - f), ('forearm', f * (1 - h)), ('hand', f * h)): F[:, jid[f'{b}.{s}']] += a * w
        done += int((a > .5).sum())
    o = np.argsort(-F, 1)[:, :4]; w = np.take_along_axis(F, o, 1); w /= w.sum(1, keepdims=True); o[w == 0] = 0
    at['JOINTS_0'] = put(o.astype(np.uint8), 'VEC4', 5121, 34962); at['WEIGHTS_0'] = put(w.astype(np.float32), 'VEC4', 5126, 34962)
# ---- hands that came with the dress go to the body, or the game would dye their shaded side in the dress's colour
mesh = {m['name']: m['primitives'][0] for m in J['meshes']}
if key.startswith('woman'):
    r_, b_ = mesh['Robe'], mesh['Body']; P = acc(r_['attributes']['POSITION']); I = acc(r_['indices']).reshape(-1, 3).astype(int)
    _, inv = np.unique((P * 50).round().astype(int), axis=0, return_inverse=True); inv = inv.reshape(-1); up = np.arange(inv.max() + 1)
    def root(i):
        while up[i] != i: up[i] = up[up[i]]; i = up[i]
        return i
    for t in inv[I]:
        a, b, c = map(root, t); up[b] = a; up[root(c)] = a
    comp = np.array([root(i) for i in inv]); take = np.zeros(len(P), bool)
    for c in np.unique(comp):
        v = P[comp == c]
        if len(v) > 80 and v[:, 1].max() < H[1] + 2.6 and np.abs(v[:, 0]).min() > 5: take |= comp == c; print('  hand', len(v), v.min(0).round(1), v.max(0).round(1))
    hand = take[I].all(1); used, ni = np.unique(I[hand], return_inverse=True); nb = J['accessors'][b_['attributes']['POSITION']]['count']
    TY = {'POSITION': 'VEC3', 'NORMAL': 'VEC3', 'TEXCOORD_0': 'VEC2', 'JOINTS_0': 'VEC4', 'WEIGHTS_0': 'VEC4'}
    for k, ty in TY.items():
        x, z = acc(b_['attributes'][k]), acc(r_['attributes'][k])[used]
        if k == 'JOINTS_0': z = z * 0; z[:, 0] = np.where(P[used, 0] > 0, jid['hand.L'], jid['hand.R'])   # whole on the hand's bone: no fingertip is left behind
        if k == 'WEIGHTS_0': z = z * 0; z[:, 0] = 1
        q = np.concatenate([x, z.astype(x.dtype)]); b_['attributes'][k] = put(q, ty, J['accessors'][b_['attributes'][k]]['componentType'], 34962)
        if k == 'POSITION': J['accessors'][-1].update(min=q.min(0).tolist(), max=q.max(0).tolist())
    b_['indices'] = put(np.concatenate([acc(b_['indices']).reshape(-1).astype(np.uint32), ni.reshape(-1).astype(np.uint32) + nb]).astype(np.uint32), 'SCALAR', 5125, 34963)
    r_['indices'] = put(I[~hand].reshape(-1).astype(np.uint32), 'SCALAR', 5125, 34963)
while len(B) % 4: B.append(0)
J['buffers'][0]['byteLength'] = len(B); js = json.dumps(J, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
open(path, 'wb').write(b'glTF' + struct.pack('<II', 2, 28 + len(js) + len(B)) + struct.pack('<I', len(js)) + b'JSON' + js + struct.pack('<I', len(B)) + b'BIN\0' + bytes(B)); print(key, 'arm vertices', done)
