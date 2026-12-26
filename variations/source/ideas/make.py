import pathlib,sys
D=pathlib.Path(__file__).resolve().parent;RQ='Request early access'
def page(n,css,body,js=''):
    (D/f'{n}.html').write_text(f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{n}</title><style>{(D/"kit.css").read_text()}{css}</style></head><body><div class="pg">{body}</div><script>{js}{(D/"glass.js").read_text()}</script></body></html>')
for f in ('sentence','markup','quiet','layers'):
    if (D/f'{f}.py').exists() and (len(sys.argv)<2 or f in sys.argv[1:]):exec((D/f'{f}.py').read_text())
