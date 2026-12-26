# Level at phone width while the main thread is blocked 45ms again and again: the water must stay finite and settle
import pathlib,urllib.parse
from playwright.sync_api import sync_playwright
V=pathlib.Path(__file__).resolve().parent.parent
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True,timeout=15000,args=["--use-angle=metal","--enable-gpu","--ignore-gpu-blocklist"]);g=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda c:er.append(c.text[:200]) if c.type=='error' else None)
    g.goto('file://'+urllib.parse.quote(f'{V}/2-level.html'));g.wait_for_function('window.__v',timeout=9000);g.evaluate("()=>{window.J=setInterval(()=>{const t=performance.now();while(performance.now()-t<45);},70)}")
    for k in range(40):g.evaluate('t=>scrollTo(0,t*innerHeight)',k/40*8);g.wait_for_timeout(60)
    g.evaluate("clearInterval(J);__v.go(8)");g.wait_for_timeout(3500);a=g.evaluate("()=>{const r=document.querySelector('#ask').getBoundingClientRect();return[r.top,innerHeight*.64]}");print('field sits at',a,'errors',er);g.screenshot(path='/private/tmp/claude-502/s/592890446199/scratchpad/shots/L2.png');b.close()
