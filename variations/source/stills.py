import sys,io,pathlib,urllib.parse
from playwright.sync_api import sync_playwright
from PIL import Image
V=pathlib.Path(__file__).resolve().parent.parent;(V/'stills').mkdir(exist_ok=True);n=sys.argv[1];i=['door','level','link','lens'].index(n)+1;t={'door':2.75,'level':2.34,'link':2.85,'lens':2.8}[n]
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True,args=["--use-angle=metal","--enable-gpu","--ignore-gpu-blocklist"]);g=b.new_page(viewport={'width':1440,'height':900},device_scale_factor=1.5);g.goto('file://'+urllib.parse.quote(f'{V}/{i}-{n}.html'));g.wait_for_function('window.__v');g.wait_for_timeout(1000)
    g.evaluate('t=>__v.go(t)',t-.5);g.wait_for_timeout(900);g.add_style_tag(content='#pv{display:none!important}')
    for k in range(12):g.evaluate('t=>scrollTo(0,t*innerHeight)',t-.5+.5*(k+1)/12);g.wait_for_timeout(50)
    g.wait_for_timeout(900 if n=='level' else 1600);Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((1440,900),Image.LANCZOS).save(V/'stills'/f'{n}.jpg',quality=90);b.close()
