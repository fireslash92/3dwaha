from playwright.sync_api import sync_playwright
import pathlib,os
pw=sync_playwright().start()
browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/tmp/chromium' if pathlib.Path('/tmp/chromium').exists() else None),args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
p=browser.new_page(viewport={'width':1366,'height':768})
p.on("pageerror",lambda r:print('ERROR',r))
p.on("console",lambda r:print(r.text[:140]) if r.type=='error' else None)
p.goto(pathlib.Path('index.html').resolve().as_uri())
p.wait_for_function("!document.getElementById('boot')",timeout=60000)
ev=p.evaluate
def snap(s):
 p.wait_for_timeout(290);p.screenshot(timeout=120000,path='/tmp/'+s+'.jpg',quality=94)
if __name__=='__main__':
 p.wait_for_timeout(500)
 snap('home')
 print(ev('[mode,tracks.map(a=>a.readyState)]'))
 p.locator('.primary').first.click()
 ev('window.manual=true;seq=3;cycle(.04)')
 snap('intro')
 ev('explore();cam.ready=false;cycle(.04)')
 snap('street')
 ev('play(3);cam.ready=false;cycle(.04)')
 snap('match')
 browser.close()
