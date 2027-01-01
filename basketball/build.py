from pathlib import Path
import base64,json,gzip
def encode(f): return base64.b64encode(Path(f).read_bytes()).decode()
code='\n'.join(Path(f+'.js').read_text() for f in 'hall.bundle gfx/stage.bundle stage world players sim arena core roster story community season matchday finals district relay light media cinema atmos defense academy youth nights arc horse team goals duo coach menu town activities street rooms drills render input'.split())
code=code.replace('CALLERMAP',Path('caller.json').read_text().strip()).replace('CALLERMP3',encode('caller.mp3'))
for i in range(3):code=code.replace('AUDIO'+str(i),encode(str(i)+'.mp3'))
A=Path('gfx/assets')
assets=json.dumps({'man':json.loads((A/'cast.json').read_text()),'cast':base64.b64encode(gzip.compress((A/'cast.bin').read_bytes(),9,mtime=0)).decode(),'tex':{f.stem:encode(f) for f in sorted((A/'cast').glob('*.webp'))},'env':{f.stem:encode(f) for f in sorted((A/'env').glob('*.webp'))}},separators=(',',':'))
Path('index.html').write_text(Path('template.html').read_text().replace('FONT',encode('font.woff2')).replace('ASSETS3D',assets).replace('\nCODE\n','\n'+code+'\n').replace('</body>', '<!-- '+(Path('docs/OFL.txt').read_text()+Path('docs/Three-LICENSE.txt').read_text()).replace('--','–')+' -->\n</body>'))
