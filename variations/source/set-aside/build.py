import sys,pathlib
R=pathlib.Path(__file__).parent; OUT=R.parent; CHK=pathlib.Path('/private/tmp/claude-502/s/592890446199/scratchpad/shots'); CHK.mkdir(parents=True,exist_ok=True)
MARK='<svg class="mark" viewBox="0 0 20 20" aria-hidden="true"><path d="M16.4 14.6A8 8 0 1 1 16.4 5.4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="10" cy="10" r="2.7" fill="currentColor"/></svg>'
f=lambda k,t='span',c='':f'<{t} class="fx {c}" data-f="{k}"></{t}>'
d=lambda k,t='span',c='':f'<{t} class="fx {c}" data-d="{k}"></{t}>'
SITE='<div class="bar" aria-hidden="true"><i></i><i></i><i></i>'+f('url','span','url')+'</div><div class="pg"><div>'+f('eb','p','eb')+f('h','h3')+f('p','p','bd')+f('cta','span','cta')+'</div><div class="cal">'+f('cal','b')+f('cs','small')+'<div class="slots">'+f('s0')+f('s1')+f('s2')+'</div></div></div>'
BRIEF='<div class="top"><span class="dot red"></span>'+d('co')+d('amt')+'</div>'+d('why','h3')+d('st','p','pr')+'<ul class="ev">'+''.join(f'<li>{d(f"et{i}","em")}{d(f"ex{i}")}</li>' for i in range(3))+'</ul><div class="do"><small>Do this now</small>'+d('doo','b')+d('when','i')+'</div>'
P3=lambda any_=True:'<small class="lb">Samples</small>'+('<button data-k="any" aria-pressed="false"><span>Anyone</span></button>' if any_ else '')+''.join(f'<button data-k="{k}" aria-pressed="{"true" if k=="nora" else "false"}"><span>{k.title()}</span></button>' for k in('nora','theo','priya'))
D3=''.join(f'<button data-k="{k}" aria-pressed="{"true" if k=="theo" else "false"}"><span class="dot {c}"></span><span>{l}</span></button>' for k,c,l in(('nora','healthy','Healthy'),('priya','warning','Warning'),('theo','red','Red')))
PLANS='<div class="plans"><div><span>Starter</span><b>$199</b><small>a month</small></div><div><span>Growth</span><b>$399</b><small>a month</small></div><div><span>Pro</span><b>$799</b><small>a month</small></div></div>'
ASK='<form class="ask" novalidate><input type="email" aria-label="Work email" placeholder="Work email" autocomplete="email"><button class="btn">Request early access</button></form><p class="note" role="status">Works with HubSpot, Pipedrive, Zoho and Close. Starter is HubSpot only.</p>'
NAMES=['hello','route','bloom','prism']
def one(i):
    n=NAMES[i]; body=(R/f'{n}.html').read_text()
    for k,v in dict(SITE=SITE,BRIEF=BRIEF,PEOPLE=P3(),PEOPLE3=P3(False),DEALS=D3,PLANS=PLANS,ASK=ASK,MARK=MARK).items(): body=body.replace('{{'+k+'}}',v)
    pv='<nav id="pv" aria-label="Preview: switch design">'+''.join(f'<a href="{j+1}-{m}.html"{" aria-current=page" if j==i else ""}>{m.title()}</a>' for j,m in enumerate(NAMES))+'<a href="index.html">All four</a></nav>'
    h=f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Churnaut, design {i+1} of 4: {n.title()}</title>\n<style>\n{(R/"core.css").read_text()}{(R/(n+".css")).read_text()}</style></head><body>\n<canvas id="gl" aria-hidden="true"></canvas>\n<main id="stage">{body}</main><div id="track"></div>\n{pv}\n<script>\n(()=>{{\n{(R/"core.js").read_text()}\n{(R/(n+".js")).read_text()}\n}})();\n</script></body></html>'
    (OUT/f'{i+1}-{n}.html').write_text(h); js=h.split('<script>\n')[1].split('\n</script>')[0]; (CHK/f'{n}.check.js').write_text(js)
for i in ([NAMES.index(a) for a in sys.argv[1:]] or range(4)): one(i)
