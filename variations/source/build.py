import sys,pathlib,re
R=pathlib.Path(__file__).parent;OUT=R.parent;CHK=pathlib.Path('/private/tmp/claude-502/s/592890446199/scratchpad/shots');CHK.mkdir(parents=True,exist_ok=True)
NAMES=['door','level','link','lens']
PEOPLE='<small class="lb">Samples</small>'+''.join(f'<button data-k="{k}" aria-pressed="{"true" if k=="nora" else "false"}"><span>{k.title() if k!="any" else "Anyone"}</span></button>' for k in('any','nora','theo','priya'))
DEALS=''.join(f'<button data-k="{k}" aria-pressed="{"true" if k=="theo" else "false"}"><span class="dot {c}"></span><span>{l}</span></button>' for k,c,l in(('nora','healthy','Healthy'),('priya','warning','Warning'),('theo','red','Red')))
PAGE='<p class="eb" data-f="eb"></p><h2 data-f="h"></h2><p data-f="p"></p><div class="row"><span class="cta" data-pill=".16" data-f="cta"></span><span class="sl"><span data-f="cal"></span>, <span data-f="s0"></span></span></div>'
SCOUT='<small data-d="co"></small><h2 data-d="why"></h2><ul><li data-d="ex0"></li><li data-d="ex1"></li><li data-d="ex2"></li></ul><p class="now" data-d="now"></p>'
PLANS='<div class="pl"><div><span>Starter</span><b>$199</b></div><div><span>Growth</span><b>$399</b></div><div><span>Pro</span><b>$799</b></div></div><p class="lede sm">A month. Works with HubSpot, Pipedrive, Zoho and Close. Starter is HubSpot only.</p>'
ASK='<input type="email" aria-label="Work email" placeholder="Work email" autocomplete="email"><button class="btn go">Request early access</button>'
HEAD='<a class="el brand" href="#" data-go="0">Churnaut</a><a class="el get btn g" href="#" data-go="7.9" data-focus="1">Request early access</a>'
def one(i):
    n=NAMES[i];b=(R/f'{n}.html').read_text()
    for k,v in dict(PEOPLE=PEOPLE,DEALS=DEALS,PAGE=PAGE,SCOUT=SCOUT,PLANS=PLANS,ASK=ASK,HEAD=HEAD).items():b=b.replace('{{'+k+'}}',v)
    pv='<nav id="pv" aria-label="Preview: switch design">'+''.join(f'<a href="{j+1}-{m}.html" aria-label="Design {j+1}, {m.title()}"{" aria-current=page" if j==i else ""}>{j+1}</a>' for j,m in enumerate(NAMES))+'<a href="index.html">All</a></nav>'
    js=(R/'core.js').read_text()+'\n'+(R/f'{n}.js').read_text()
    (OUT/f'{i+1}-{n}.html').write_text(f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Churnaut, design {i+1} of 4: {n.title()}</title>\n<style>\n{(R/"min.css").read_text()}{(R/(n+".css")).read_text()}</style></head><body>\n<canvas id="gl" aria-hidden="true"></canvas>\n<main id="stage">{b}</main><div id="track"></div>\n{pv}\n<script>\n(()=>{{\n{js}\n}})();\n</script></body></html>');(CHK/f'{n}.check.js').write_text(js)
for i in([NAMES.index(a) for a in sys.argv[1:]] or [i for i in range(4) if (R/f'{NAMES[i]}.js').exists()]):one(i)
