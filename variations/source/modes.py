# modes.py look: reduced motion, no WebGL, reduced transparency at three scroll stops + keyboard focus order
import sys,io,pathlib,urllib.parse
from playwright.sync_api import sync_playwright
from PIL import Image
V=pathlib.Path(__file__).resolve().parent.parent;n=sys.argv[1];i=['door','level','link','lens'].index(n)+1;ims=[]
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True,args=["--use-angle=metal","--enable-gpu","--ignore-gpu-blocklist"])
    for m in('rm','nogl','rt'):
        g=b.new_page(viewport={'width':1280,'height':800},**({'reduced_motion':'reduce'} if m=='rm' else {}));er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda c:er.append(c.text[:200]) if c.type=='error' else None)
        if m=='rt':g.context.new_cdp_session(g).send('Emulation.setEmulatedMedia',{'features':[{'name':'prefers-reduced-transparency','value':'reduce'}]})
        g.goto('file://'+urllib.parse.quote(f'{V}/{i}-{n}.html')+('?nogl' if m=='nogl' else ''));g.wait_for_function('window.__v');g.wait_for_timeout(500)
        for t in(2.8,4.25,6.05,8):g.evaluate('t=>__v.go(t)',t);g.wait_for_timeout(1100);ims.append(Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((512,320),Image.LANCZOS))
        if m=='rm':
            g.evaluate('__v.go(4.25)');g.wait_for_timeout(500);f=[]
            for k in range(8):g.keyboard.press('Tab');f.append(g.evaluate("(document.activeElement.textContent||document.activeElement.placeholder||'').trim().slice(0,14)"))
            print(n,'tab order',f)
        print(n,m,'errors',er[:3]);g.close()
    b.close()
s=Image.new('RGB',(512*4+18,320*3+12),'#777')
for k,im in enumerate(ims):s.paste(im,((k%4)*518,(k//4)*326))
s.save(f'/private/tmp/claude-502/s/592890446199/scratchpad/shots/m_{n}.png')
