# strip.py look WxH from to step cols scale : contact sheet of a real scroll
import sys,io,pathlib,urllib.parse
from playwright.sync_api import sync_playwright
from PIL import Image
n,sz=sys.argv[1:3];a,b_,st=map(float,sys.argv[3:6]);cols=int(sys.argv[6]);sc=float(sys.argv[7]);w,h=map(int,sz.split('x'))
R=str(pathlib.Path(__file__).resolve().parent.parent)+'/';i=['hello','route','bloom','prism'].index(n)+1
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True,args=["--use-angle=metal","--enable-gpu","--ignore-gpu-blocklist"]);pg=b.new_page(viewport={'width':w,'height':h});er=[]
    pg.on('console',lambda m:er.append(m.text[:300]) if m.type in('error','warning') else None);pg.on('pageerror',lambda e:er.append('PAGE '+str(e)))
    pg.goto('file://'+urllib.parse.quote(f'{R}{i}-{n}.html'));pg.wait_for_function('window.__v');pg.evaluate('t=>__v.go(t)',a);pg.wait_for_timeout(1200);I=[];t=a
    while t<=b_+1e-6:
        pg.evaluate("async t=>{const y0=scrollY,y1=t*innerHeight,s=performance.now();await new Promise(k=>{const g=()=>{const u=Math.min(1,(performance.now()-s)/320);scrollTo(0,y0+(y1-y0)*u);u<1?requestAnimationFrame(g):k()};g()})}",t);I.append(Image.open(io.BytesIO(pg.screenshot())).convert('RGB'));t+=st
    print(n,er[:3]);b.close()
W,H=int(w*sc),int(h*sc);r=-(-len(I)//cols);s=Image.new('RGB',(W*cols+4*(cols-1),H*r+4*(r-1)),'#777')
for k,m in enumerate(I):s.paste(m.resize((W,H),Image.LANCZOS),((k%cols)*(W+4),(k//cols)*(H+4)))
s.save('/private/tmp/claude-502/s/592890446199/scratchpad/shots/s_'+n+'.png')
