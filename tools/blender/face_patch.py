# يرسم رقعتي الوجه لنموذج بخامة جاهزة: عينان مغمضتان (للرمشة)، وفم مغلق بابتسامة (يتناوب مع الفم المفتوح وقت الكلام).
# المدخل صورة أمامية للوجه بلون الخامة فقط (512×512، تغطي x من -7 إلى 7 وz من 23.5 إلى 37.5 بوحدات اللعبة)،
# والمخرج صورة شفافة بنفس الإسقاط، فيها الرقعتان فقط. تُرسم من ألوان الوجه نفسه: الجلد من تحت كل عين، والجفن من لون جفنه.
#   python3 tools/blender/face_patch.py front.png patch.png --eyes "45,205,195,340;315,200,468,335" --mouth "205,378,305,435"
import sys, math
from PIL import Image, ImageDraw, ImageFilter
src, dst = sys.argv[1], sys.argv[2]
arg = lambda k, d: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
EYES = [tuple(map(int, b.split(','))) for b in arg('--eyes', '45,205,195,340;315,200,468,335').split(';')]
MOUTH = tuple(map(int, arg('--mouth', '205,378,305,435').split(',')))
im = Image.open(src).convert('RGBA'); W, H = im.size; px = im.load()
out = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(out)
def avg(box):
    x0, y0, x1, y1 = box; n = 0; c = [0, 0, 0]
    for y in range(y0, y1):
        for x in range(x0, x1):
            p = px[x, y]
            if p[3] > 200: c = [a + b for a, b in zip(c, p[:3])]; n += 1
    return tuple(v // max(1, n) for v in c)
def darkest(box):
    x0, y0, x1, y1 = box; best = (999, (60, 35, 25))
    for y in range(y0, y1):
        for x in range(x0, x1):
            p = px[x, y]; s = sum(p[:3])
            if p[3] > 200 and s < best[0]: best = (s, p[:3])
    return best[1]
def fill_skin(box, pad=8):
    """cover a feature with skin: each column takes the skin just below it, shading a touch darker toward the top (the lid's shadow)"""
    x0, y0, x1, y1 = box; cx, cy, rx, ry = (x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2 + pad, (y1 - y0) / 2 + pad
    mask = Image.new('L', (W, H), 0); ImageDraw.Draw(mask).ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=255); mask = mask.filter(ImageFilter.GaussianBlur(5))
    global out, dr
    layer = Image.new('RGB', (W, H), (0, 0, 0)); lp = layer.load()
    for x in range(int(cx - rx) - 6, int(cx + rx) + 7):
        below = avg((max(0, x - 3), int(cy + ry) + 2, min(W, x + 4), min(H, int(cy + ry) + 12)))
        for y in range(int(cy - ry) - 6, int(cy + ry) + 7):
            k = max(0, min(1, (cy + ry - y) / (2 * ry))); sh = 1 - .08 * k
            lp[x, y] = (int(below[0] * sh), int(below[1] * sh), int(below[2] * sh))
    layer = layer.convert('RGBA'); layer.putalpha(mask); out = Image.alpha_composite(out, layer); dr = ImageDraw.Draw(out)
for (x0, y0, x1, y1), side in zip(EYES, (-1, 1)):
    lid = tuple(min(255, int(c * 1.0 + 18)) for c in darkest((x0, y0, x1, y0 + (y1 - y0) // 3)))   # a dark brown, not black
    fill_skin((x0, y0, x1, y1), 10)
    # the closed lid: a soft curve sagging a little, thick in the middle, with a flick of lashes at the outer corner
    cx = (x0 + x1) / 2; yb = y0 + (y1 - y0) * .58; w = (x1 - x0) * .46
    pts = [(cx + w * t, yb + (1 - t * t) * (y1 - y0) * .1) for t in [i / 30 * 2 - 1 for i in range(31)]]
    for i, (a, b) in enumerate(zip(pts, pts[1:])):
        th = 4 + 6 * math.sin(i / 30 * math.pi); dr.line([a, b], fill=lid + (255,), width=int(th))
    outer = pts[0] if side < 0 else pts[-1]
    for k in range(3): dr.line([outer, (outer[0] + side * -1 * (-8 - k * 4), outer[1] - 6 - k * 5)], fill=lid + (255,), width=3)
fill_skin(MOUTH, 6)
x0, y0, x1, y1 = MOUTH; lip = darkest(MOUTH); cx = (x0 + x1) / 2; yb = y0 + (y1 - y0) * .42; w = (x1 - x0) * .36
pts = [(cx + w * t, yb + (1 - t * t) * 7) for t in [i / 20 * 2 - 1 for i in range(21)]]
for a, b in zip(pts, pts[1:]): dr.line([a, b], fill=tuple(int(c * .75) for c in lip) + (255,), width=7)
out.save(dst)
prev = im.copy(); prev.alpha_composite(out); prev.save(dst.replace('.png', '_preview.png'))
print('ok', dst)
