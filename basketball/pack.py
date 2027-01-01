from pathlib import Path
import zipfile,shutil
D=Path('/mnt/data')
copy=shutil.copyfile
copy('index.html',D/'Above-The-Rim-v25.html')
def pack(name,items):
 dest=D/('Above-The-Rim-v25-'+name+'.zip')
 with zipfile.ZipFile(dest,'w',zipfile.ZIP_DEFLATED) as z:
  for item in items:
   if type(item)==tuple:z.write(*item)
   else:z.write(item)
 with zipfile.ZipFile(dest) as z:
  assert z.testzip() is None
  if 'index.html' in z.namelist():assert z.read('index.html')==Path('index.html').read_bytes()
  print(dest.name,len(z.namelist()))
web=['index.html','README-AR.txt',('docs/SIMULATION.md','Controls.md'),'docs/OFL.txt','docs/Three-LICENSE.txt',('docs/WORLD_DESIGN.md','City.md')]
pack('Web',web)
if Path('Above-The-Rim.exe').exists():pack('Windows',web+['Above-The-Rim.exe','docs/Zig-LICENSE.txt'])
docs=list(Path('docs').glob('*'))
pack('Source',docs+['template.html','index.html','build.py','launcher.c','README-AR.txt','probe.py','font.ttf','font.woff2','caller.json','preview10.py','preview14.py','preview15.py','preview16.py','preview17.py','preview18.py','preview19.py','preview20.py','preview21.py','preview22.py','preview23.py','preview24.py','preview25.py','hall.mjs','pack.py']+[f for pattern in ['*.js','*.mp3','*.wav','tests/*.py','tests/*.cjs'] for f in Path('.').glob(pattern)])
