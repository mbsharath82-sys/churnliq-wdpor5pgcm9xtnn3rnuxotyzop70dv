import sys,io,pathlib,urllib.parse
from playwright.sync_api import sync_playwright
from PIL import Image
D=pathlib.Path(__file__).resolve().parent;O=D.parent.parent/'images';S=pathlib.Path('/private/tmp/claude-502/s/592890446199/scratchpad/shots');n=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True,timeout=20000,args=["--use-angle=metal","--enable-gpu","--ignore-gpu-blocklist"]);g=b.new_page(viewport={'width':1440,'height':900},device_scale_factor=1.5);er=[];g.on('console',lambda c:er.append(c.text[:300]) if c.type=='error' else None);g.on('pageerror',lambda e:er.append(str(e)))
    u='file://'+urllib.parse.quote(str(D/f'{n}.html'));g.goto(u);g.wait_for_function('window.__done',timeout=20000);H=g.evaluate("document.querySelector('.pg').offsetHeight");g.set_viewport_size({'width':1440,'height':H});g.wait_for_timeout(1200)
    im=Image.open(io.BytesIO(g.screenshot(timeout=30000))).convert('RGB');im.save(O/f'{n}.png');im.resize((900,round(im.height*900/im.width)),Image.LANCZOS).save(S/f'{n}.png');print(n,im.size,er[:3]);b.close()
