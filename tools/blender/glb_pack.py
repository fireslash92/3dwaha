# يصغّر ملف glb بعد التصدير: أوزان العظام والألوان تُحفظ بايتًا واحدًا لكل قيمة بدل رقم عشري من أربعة بايتات
# (صيغة glTF تسمح بها: UNSIGNED_BYTE مع normalized)، ويُعاد ترتيب المخزن بلا فراغات.
#   python3 tools/blender/glb_pack.py model.glb
import json, struct, sys, array

def pack(path):
    b = open(path, 'rb').read()
    jl = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + jl])
    o = 20 + jl; bl = struct.unpack('<I', b[o:o + 4])[0]; bin_ = b[o + 8:o + 8 + bl]
    views = [bin_[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']] for v in j['bufferViews']]
    done = set()
    for m in j['meshes']:
        for p in m['primitives']:
            for k in ('WEIGHTS_0', 'COLOR_0'):
                ai = p['attributes'].get(k)
                if ai is None or ai in done: continue
                acc = j['accessors'][ai]
                if acc['componentType'] != 5126 or acc['type'] != 'VEC4' or acc.get('byteOffset', 0) or 'byteStride' in j['bufferViews'][acc['bufferView']]: continue
                f = array.array('f'); f.frombytes(views[acc['bufferView']][:acc['count'] * 16])
                out = bytearray(acc['count'] * 4)
                for i in range(acc['count']):
                    q = [max(0, min(255, round(f[i * 4 + c] * 255))) for c in range(4)]
                    if k == 'WEIGHTS_0':   # the four weights must still add up to exactly one
                        d = 255 - sum(q); q[q.index(max(q))] += d
                    out[i * 4:i * 4 + 4] = bytes(q)
                views.append(bytes(out)); j['bufferViews'].append({'buffer': 0, 'byteLength': len(out)})
                acc['bufferView'] = len(views) - 1; acc['componentType'] = 5121; acc['normalized'] = True
                acc.pop('min', None); acc.pop('max', None); done.add(ai)
    # keep only the views still in use, laid out again 4-byte aligned
    used = {a['bufferView'] for a in j['accessors'] if 'bufferView' in a} | {i['bufferView'] for i in j.get('images', []) if 'bufferView' in i}
    remap, nv, data = {}, [], bytearray()
    for i, v in enumerate(j['bufferViews']):
        if i not in used: continue
        while len(data) % 4: data.append(0)
        v = dict(v); v['byteOffset'] = len(data); v['byteLength'] = len(views[i]); data += views[i]
        remap[i] = len(nv); nv.append(v)
    j['bufferViews'] = nv
    for a in j['accessors']:
        if 'bufferView' in a: a['bufferView'] = remap[a['bufferView']]
    for im in j.get('images', []):
        if 'bufferView' in im: im['bufferView'] = remap[im['bufferView']]
    while len(data) % 4: data.append(0)
    j['buffers'] = [{'byteLength': len(data)}]
    js = json.dumps(j, separators=(',', ':')).encode()
    while len(js) % 4: js += b' '
    out = struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(data)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(data), 0x004E4942) + bytes(data)
    open(path, 'wb').write(out); return len(b), len(out)

if __name__ == '__main__':
    for p in sys.argv[1:]: print(p, *pack(p))
