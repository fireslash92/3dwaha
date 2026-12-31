import sys
sys.path.insert(0,'.')
from probe import *
p.close()
p=browser.new_page(viewport={'width':844,'height':390},is_mobile=True,has_touch=True)
p.goto(pathlib.Path('index.html').resolve().as_uri())
p.evaluate('window.manual=true;game=fresh();play(0);cycle(.02)')
d=p.context.new_cdp_session(p)
def pos(k,i):
 r=p.locator('[data-key='+k+']').bounding_box()
 return dict(x=r['x']+r['width']/2,y=r['y']+r['height']/2,id=i)
def emit(event,*keys):
 d.send('Input.dispatchTouchEvent',dict(type='touch'+event,touchPoints=[pos(k,i) for i,k in enumerate(keys)]))
emit('Start','KeyD');emit('Start','KeyD','Space')
assert p.evaluate('keys.KeyD&&keys.Space')
emit('Move','KeyW','Space')
assert p.evaluate('keys.KeyW&&!keys.KeyD&&keys.Space')
emit('End')
assert p.evaluate('!keys.KeyD&&!keys.KeyW&&!keys.Space')
emit('Start','KeyJ');p.evaluate('cycle(.04)');emit('End')
assert p.evaluate('match.user.action==="stepback"')
p.evaluate('arcStart(false);cycle(.02)')
assert p.locator('#touch button').count()==1
print('slide, dual touch, release, step back, arc isolated OK')
browser.close()
