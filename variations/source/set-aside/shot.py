# shot.py look WxH t,t,t [scale] [cols] [js]: stills
import sys,io
from playwright.sync_api import sync_playwright
from PIL import Image
n,sz,ts=sys.argv[1:4];sc=float(sys.argv[4]) if len(sys.argv)>4 else .5;cols=int(sys.argv[5]) if len(sys.argv)>5 else 3;js=sys.argv[6] if len(sys.argv)>6 else '';extra=dict(a.split('=') for a in sys.argv[7:])
import pathlib,urllib.parse
w,h=map(int,sz.split('x'));R=str(pathlib.Path(__file__).resolve().parent.parent)+'/';O='/private/tmp/claude-502/s/592890446199/scratchpad/shots/';i=['hello','route','bloom','prism'].index(n)+1
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True,args=["--use-angle=metal","--enable-gpu","--ignore-gpu-blocklist"]);pg=b.new_page(viewport={'width':w,'height':h},device_scale_factor=float(extra.get('dpr',1)),**({'reduced_motion':'reduce'} if 'rm' in extra else {}));er=[]
    pg.on('console',lambda m:er.append(m.text[:700]) if m.type in('error','warning') else None);pg.on('pageerror',lambda e:er.append('PAGE '+str(e)))
    pg.goto('file://'+urllib.parse.quote(f'{R}{i}-{n}.html')+extra.get('q',''));pg.wait_for_function('window.__v',timeout=20000);ims=[]
    for t in ts.split(','):
        pg.evaluate('t=>__v.go(t)',float(t));pg.wait_for_timeout(1500)
        if js:
            v=pg.evaluate(js)
            if v is not None:print(v)
        if js:pg.evaluate('0');pg.wait_for_timeout(int(extra.get('wait','1600')))
        ims.append(Image.open(io.BytesIO(pg.screenshot())).convert('RGB'))
    print(n,sz,'q',pg.evaluate('__v.q'),'ERR',er[:4]);b.close()
W,H=int(w*sc),int(h*sc);rows=-(-len(ims)//cols);s=Image.new('RGB',(W*cols+6*(cols-1),H*rows+6*(rows-1)),'#777')
for k,im in enumerate(ims):s.paste(im.resize((W,H),Image.LANCZOS),((k%cols)*(W+6),(k//cols)*(H+6)))
s.save(O+extra.get('o',n)+'.png')
