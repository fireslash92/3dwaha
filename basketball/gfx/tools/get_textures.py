import json,urllib.request,concurrent.futures as cf,io,sys
from PIL import Image
L={'plaster':'white_plaster_rough_01','adobe':'patterned_clay_plaster','paving':'square_brick_paving','paver2':'herringbone_pavement','sand':'sand_01','asphalt':'asphalt_02','court':'clean_asphalt','wood':'wood_floor_deck'}
def get(u):return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'asset-fetch'}),timeout=60).read()
def one(kv):
    k,n=kv;f=json.loads(get('https://api.polyhaven.com/files/'+n))
    for t,out in(('Diffuse','d'),('nor_gl','n')):
        im=Image.open(io.BytesIO(get(f[t]['1k']['jpg']['url']))).convert('RGB').resize((512,512),Image.LANCZOS);im.save(f'env/{k}_{out}.webp',quality=80 if out=='d' else 84)
    return k,n
with cf.ThreadPoolExecutor(8) as ex:
    for r in ex.map(one,L.items()):print(r)
W=Image.new('RGB',(256*8,512))
for i,k in enumerate(L):
    for j,o in enumerate('dn'):W.paste(Image.open(f'env/{k}_{o}.webp').resize((256,256)),(i*256,j*256))
W.save('out/envtex.png')
