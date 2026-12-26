# perf.py look: real wheel scroll through the page at 2x, frame times + clicks
import sys,pathlib,urllib.parse
from playwright.sync_api import sync_playwright
R=str(pathlib.Path(__file__).resolve().parent.parent)+'/';N=['door','level','link','lens']
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",headless=True,args=["--use-angle=metal","--enable-gpu","--ignore-gpu-blocklist"])
    for n in sys.argv[2:] or N:
        i=N.index(n)+1;pg=b.new_page(viewport={'width':1440,'height':900},device_scale_factor=2);er=[]
        pg.on('console',lambda m:er.append(m.text[:300]) if m.type=='error' else None);pg.on('pageerror',lambda e:er.append('PAGE '+str(e)))
        pg.goto('file://'+urllib.parse.quote(f'{R}{i}-{n}.html'));pg.wait_for_function('window.__v');pg.wait_for_timeout(1200)
        if sys.argv[1]=='clicks':pg.evaluate('window.F=Array(99).fill(0)')
        else:pg.evaluate("()=>{window.F=[];let l=performance.now();(function f(t){F.push(t-l);l=t;requestAnimationFrame(f)})(l)}");pg.mouse.move(700,600)
        for k in range(64 if sys.argv[1]=='speed' else 0):pg.mouse.wheel(0,116);pg.wait_for_timeout(60)
        pg.wait_for_timeout(500);r=pg.evaluate("()=>{const f=F.slice(5).sort((a,b)=>a-b),q=x=>f[Math.floor(f.length*x)].toFixed(1);return{med:q(.5),p95:q(.95),p99:q(.99),max:f[f.length-1].toFixed(0),slow:f.filter(x=>x>25).length,n:f.length,q:__v.q,T:__v.T.toFixed(2)}}")
        if sys.argv[1]=='speed':print(n,r,'ERR',er[:3]);pg.close();continue
        pg.evaluate("__v.go(4.25)");pg.wait_for_timeout(900);out=[]
        for k in('theo','any','priya'):
            pg.click(f'#who [data-k={k}]',timeout=4000);pg.wait_for_timeout(2300);out.append(pg.evaluate("document.querySelector('#pg h2').textContent.slice(0,16)+'|'+document.querySelector('#who [aria-pressed=true]').textContent"))
        pg.evaluate("__v.go(6.05)");pg.wait_for_timeout(900)
        for k in('nora','priya'):pg.click(f'#deals [data-k={k}]',timeout=4000);pg.wait_for_timeout(1300);out.append(pg.evaluate("document.querySelector('#sc h2').textContent.slice(0,14)"))
        pg.evaluate("__v.go(8)");pg.wait_for_timeout(900);pg.fill('#ask input','a@b.co');pg.click('#ask button');out.append(pg.inner_text('#msg'));print(n,r,out,'ERR',er[:3]);pg.close()
    b.close()
