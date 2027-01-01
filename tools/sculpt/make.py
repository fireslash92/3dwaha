# ينحت وحوش اللعبة وزعماءها ويكتبها في assets/models:
#   python tools/sculpt/make.py yeti ifrit ...   (أو all)   [--out DIR]
# المتطلبات: pip install numpy scipy scikit-image pillow fast-simplification xatlas
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bosses, regionals, marsh, noon, souq, fangs, vigil, river, kings, mirrors, lords
from kit import ROOT
a = sys.argv[1:]; out = os.path.join(ROOT, 'assets/models')
if '--out' in a: i = a.index('--out'); out = a[i + 1]; del a[i:i + 2]
ALL = {**bosses.ALL, **regionals.ALL, **marsh.ALL, **noon.ALL, **souq.ALL, **fangs.ALL, **vigil.ALL, **river.ALL, **kings.ALL, **mirrors.ALL, **lords.ALL}
for n in (list(ALL) if a == ['all'] else a): s = ALL[n](); s.write(os.path.join(out, f'mon_{n}.glb'))
