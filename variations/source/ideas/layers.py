css='''
:root{--bg:#eaf1f1;--ink:#0c1a1a;--sub:#48605f;--glass:rgba(255,255,255,.3);--shade:rgba(20,60,60,.3);--f:2;--sat:1;--ok:#1fa35a;--warn:#e2930c;--red:#e63a2e;--dk:#0b6a62}
.pg{height:6150px}.pg>*{position:absolute}#c{left:0;top:0;width:1440px;height:6150px}.top{left:56px;right:56px;top:34px;display:flex;font-size:18px;font-weight:600}.top a{margin-left:auto}
h1{left:56px;top:122px;font-size:104px;letter-spacing:-.048em;line-height:1.01;width:1330px}.in{left:60px;top:362px;width:560px;font-size:22px;line-height:1.42;color:var(--sub);background:none;border-radius:0}
.f{left:0;top:0;transform-origin:0 0;width:760px;text-align:left;color:#0a1f1f}.f *{position:absolute;white-space:nowrap}.f h2{letter-spacing:-.045em}
.n{left:1040px;width:344px}.n b{display:block;font-size:29px;line-height:1.14;letter-spacing:-.032em;font-weight:600;margin-bottom:8px}.n p{font-size:18.5px;line-height:1.43;color:var(--sub)}.n .d{display:grid;grid-template-columns:78px 1fr;font-size:17px;padding:9px 0;border-top:1px solid rgba(10,50,50,.16);line-height:1.35}.n .d span{color:var(--sub)}
svg.ld{left:0;top:0;width:1440px;height:6150px;fill:none;stroke:#0b3d3b;stroke-width:1.4;opacity:.55}
.end{left:56px;top:5800px;right:56px;display:flex;align-items:center;justify-content:space-between}.end h2{font-size:66px;letter-spacing:-.045em}.ask{position:relative;width:590px;height:86px;border-radius:43px;display:flex;align-items:center;justify-content:space-between;padding:0 13px 0 34px;font-size:21px;color:var(--sub)}.ask b{background:var(--ink);color:#fff;height:60px;border-radius:30px;display:flex;align-items:center;padding:0 28px;font-weight:600;font-size:19px}
'''
# id: centre x,y (screen), half sizes x,y,z, corner, kind (0 glass, 1 white, 2 tinted glass), tint rgb
O=[('page',500,880,372,13,250,54,0),('head',500,1330,372,20,118,54,0),('copy',500,1610,372,13,96,54,0),('btn',330,1880,170,24,80,78,3),('cal',690,1935,190,18,96,54,0),
 ('rule',500,2330,372,18,200,54,0),('link',500,2760,330,22,86,84,0),('site',500,3190,372,34,250,54,1),
 ('scout',500,3860,372,24,250,54,0),('r',400,3752,54,54,54,54,4),('y',520,3800,40,40,40,40,5),('g',650,3790,30,30,30,30,6),
 ('c1',300,4440,120,44,120,34,0),('c2',545,4362,120,44,120,34,0),('c3',455,4596,120,44,120,34,0),('c4',700,4518,120,44,120,34,0),
 ('p1',250,5290,112,60,112,30,0),('p2',500,5150,112,130,112,30,0),('p3',750,4990,112,250,112,30,0)]
import json
def face(oid,html,dx=0,dz=0):
    o=next(o for o in O if o[0]==oid);_,cx,cy,hx,hy,hz,*r=o;c,s,st,ct=.9063,.4226,.6691,.7431
    ox=cx+c*(-hx+dx)+s*(-hz+dz);oy=cy-hy*ct-s*st*(-hx+dx)+c*st*(-hz+dz)
    return f'<div class="f" style="transform:matrix({c},{-s*st:.4f},{s},{c*st:.4f},{ox:.1f},{oy:.1f})">{html}</div>'
P=lambda x,y,fs,t,x2='':f'<span style="left:{x}px;top:{y}px;font-size:{fs}px;font-weight:600;letter-spacing:-.04em;line-height:1.04;{x2}">{t}</span>'
faces=face('page',P(52,44,19,'For Copperleaf Dental','letter-spacing:-.01em;color:#3c5a58')+P(50,80,66,'Fill tomorrow’s<br>empty chairs tonight.')+P(52,238,24,'When a patient cancels, the next one on the list<br>gets the slot. Your front desk never picks up<br>the phone.','font-weight:500;letter-spacing:-.02em;line-height:1.36;color:#2b4947')+P(52,384,25,'See a clinic day','background:#0b2422;color:#fff;padding:20px 32px;border-radius:34px;letter-spacing:-.02em')+P(340,404,25,'20 minutes with Sam','letter-spacing:-.02em'))
faces+=face('head',P(48,48,70,'Fill tomorrow’s<br>empty chairs tonight.'))+face('copy',P(48,40,29,'When a patient cancels, the next one on the list<br>gets the slot. Your front desk never picks up<br>the phone.','font-weight:500;letter-spacing:-.022em;line-height:1.33'))
faces+=face('btn',P(48,56,38,'See a clinic day','color:#fff'))+face('cal',P(40,34,36,'20 minutes<br>with Sam')+P(40,126,24,'Tuesday 8:30','font-weight:500;letter-spacing:-.02em;color:#2b4947'))
faces+=face('rule',P(48,44,26,'When industry is','letter-spacing:-.02em;color:#3c5a58')+P(46,76,72,'Dental')+P(48,192,29,'show the clinic headline and copy,<br>the clinic button, and Sam’s calendar.','font-weight:500;letter-spacing:-.022em;line-height:1.35')+P(48,302,24,'Your rule. Change it any time.','font-weight:500;letter-spacing:-.02em;color:#3c5a58'))
faces+=face('link',P(56,50,62,'yoursite.com/nora','color:#0b6a62'))
faces+=face('site',P(50,48,74,'Your existing<br>website')+P(52,230,27,'Same pages. Same design. Same address.','font-weight:500;letter-spacing:-.02em;color:#506664')+P(52,392,25,'&lt;script src="churnaut.js"&gt;&lt;/script&gt;','font-family:ui-monospace,Menlo,monospace;font-weight:500;letter-spacing:-.04em;background:#e3efee;padding:20px 26px;border-radius:16px'))
faces+=face('scout',P(48,356,80,'Scout AI'))
for k,(i,t) in enumerate((('c1','HubSpot'),('c2','Pipedrive'),('c3','Zoho'),('c4','Close'))):faces+=face(i,P(28,96,40 if k else 42,t))
for i,p,t in(('p1','$199','Starter'),('p2','$399','Growth'),('p3','$799','Pro')):faces+=face(i,P(26,38,68,p)+P(29,120,25,t+'<br>a month','font-weight:500;letter-spacing:-.02em;line-height:1.25;color:#2b4947'))
def note(y,h,p,x=''):return f'<div class="n" style="top:{y}px"><b>{h}</b>{f"<p>{p}</p>" if p else ""}{x}</div>'
D_=lambda a,b_:f'<div class="d"><span>{a}</span><div>{b_}</div></div>'
notes=[(770,'What Nora sees','A page about her clinic, on your website. Nora is a sample prospect.',''),(1290,'The words change','Four things are written for each prospect: headline, copy, button and calendar.',''),(2210,'You write the rules','Say what each kind of prospect should see, using what your CRM already knows.',''),(2660,'The link tells you who','You sent it to Nora and nobody else. When it’s clicked, there’s no guessing from IP addresses.',''),(3080,'Your site stays put','One snippet, no rebuild. Everything above sits on top of the website you have today.',''),
 (3640,'Scout AI reads the visit','It puts site visits next to your CRM and marks every deal healthy, warning or red.','<div style="height:16px"></div>'+D_('Red','<b style="display:inline;font-size:17px;letter-spacing:-.01em">Theo has gone quiet, but he’s still looking</b>')+D_('CRM','No reply in 12 days')+D_('Site','Opened pricing four times this week')+D_('Pressure','Price')+D_('Do now','<b style="display:inline;font-size:17px;letter-spacing:-.01em">Send him the one-kitchen price today</b>')),
 (4410,'It rests on your CRM','HubSpot, Pipedrive, Zoho or Close. Starter works with HubSpot only.',''),(5040,'Pick a height','Starter, Growth or Pro. Priced by the month.','')]
ld=[(880,790,900,790,1020),(1330,1310,900,1310,1020),(2330,2230,0,0,0),(2760,2680,0,0,0),(3190,3100,0,0,0),(3860,3660,0,0,0)]
L=''.join(f'<path d="M{x} {y+18} L1020 {y+18}"/><circle cx="{x}" cy="{y+18}" r="4" fill="#0b3d3b" stroke="none"/>' for x,y in((900,770),(905,1290),(880,2210),(850,2660),(905,3080),(900,3640),(858,4410),(890,5040)))
# the dotted lines an exploded drawing uses to show how parts fit together
import math
def corner(o,a,b_):
    _,cx,cy,hx,hy,hz,rr,*k=o;c,s,st=.9063,.4226,.6691;q=rr*.3;X=a*(hx-q);Z=b_*(hz-q);return cx+c*X+s*Z,cy-s*st*X+c*st*Z
S={o[0]:o for o in O};dash=''
for a,b_ in((-1,-1),(1,-1),(-1,1),(1,1)):
    for u,v in(('page','head'),('head','copy'),('copy','rule'),('rule','site'),('site','scout')):
        x0,y0=corner(S['page'],a,b_);p=corner(S[u],a,b_);r=corner(S[v],a,b_)
        dash+=f'<path d="M{p[0]:.0f} {p[1]:.0f} L{r[0]:.0f} {r[1]:.0f}" stroke-dasharray="2 9" stroke-linecap="round" stroke-width="2"/>'
b=f'''<canvas id="c"></canvas><svg class="ld" style="opacity:.32">{dash}</svg>{faces}<svg class="ld">{L}</svg><div class="top"><span>Churnaut</span><a>{RQ}</a></div><h1>Your CRM knows who they are. Your website should too.</h1><p class="in">Here’s your website with the lid off. See what Churnaut adds, layer by layer, and what it never touches.</p>{''.join(note(*n) for n in notes)}<div class="end"><h2>Put it on your site.</h2><div class="lg ask">Work email<b>{RQ}</b></div></div>'''
js='const OB='+json.dumps(O)+''';const W=1440,H=6150;
const FSL=`#version 300 es
precision highp float;out vec4 o;uniform float uS,uH;uniform vec2 uJ;uniform int uN;uniform vec4 uC[12],uD[12];uniform float uK[12];
const vec3 R=vec3(.9063,0.,.4226),Fw=vec3(.4226*.7431,-.6691,-.9063*.7431),U=vec3(.4226*.6691,.7431,-.9063*.6691);
float ob(vec3 p,int i){p-=uC[i].xyz;vec4 s=uD[i];if(uK[i]>3.5)return length(p)-s.x;float e=5.;vec2 q=abs(p.xz)-s.xz+s.w;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-s.w;vec2 w=vec2(d,abs(p.y)-s.y)+e;return min(max(w.x,w.y),0.)+length(max(w,0.))-e;}
float map(vec3 p){float d=1e5;for(int i=0;i<uN;i++)d=min(d,ob(p,i));return d;}int who(vec3 p){float d=1e5;int k=0;for(int i=0;i<uN;i++){float e=ob(p,i);if(e<d){d=e;k=i;}}return k;}
vec3 nr(vec3 p){vec2 e=vec2(1.,-1.)*.35;return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
vec3 back(vec2 s){float v=s.y/uH;vec3 c=mix(vec3(.955,.975,.975),vec3(.845,.905,.903),smoothstep(.0,1.,v)*.55+.35*smoothstep(300.,1500.,abs(s.x-520.)));return c;}
vec3 env(vec3 d){vec3 c=mix(vec3(.60,.72,.715),vec3(1.02),smoothstep(-.5,.75,d.y));vec2 t=d.xz/max(d.y,.08);if(d.y>0.)c+=vec3(1.)*smoothstep(.12,-.12,max(abs(t.x+.5)-.55,abs(t.y+.2)-.9))*.75;c-=vec3(.34,.27,.27)*smoothstep(.16,.0,abs(d.y+.05));return c;}
float sun(vec3 p,int me){float s=1.;for(int i=0;i<uN;i++){if(i==me)continue;vec3 c=uC[i].xyz;float h=c.y-uD[i].y-p.y;if(h<2.||h>900.)continue;vec2 q=p.xz+vec2(-.22,.16)*h-c.xz;vec4 z=uD[i];vec2 a=abs(q)-z.xz+z.w;float d=length(max(a,0.))+min(max(a.x,a.y),0.)-z.w;float b=26.+h*.10;float in_=smoothstep(b,-b,d);float rim=exp(-pow((d+b*.35)/(b*.55),2.));s*=1.-in_*(uK[i]>.5&&uK[i]<1.5?.34:.17)-rim*.10+smoothstep(-b*1.2,-b*2.6,d)*.07;}return s;}
void main(){vec2 f=vec2(gl_FragCoord.x,uH*uS-gl_FragCoord.y);vec2 s=(f+uJ)/uS;vec3 bg=back(s);vec3 p=R*s.x-U*s.y-Fw*2600.,r=Fw;
 /* start close to the parts */
 float t=0.,tE=6200.;bool hit=false;for(int i=0;i<110;i++){float d=map(p+r*t);if(d<.12){hit=true;break;}t+=d;if(t>tE)break;}
 vec3 col=vec3(0.),th=vec3(1.);if(!hit){o=vec4(bg,1.);return;}p+=r*t;bool done=false;vec2 S=s;
 for(int k=0;k<7;k++){int m=who(p);float K=uK[m];vec3 n=nr(p);float c=clamp(-dot(r,n),0.,1.);
  if(K>.5&&K<1.5){float l=.80+.24*max(dot(n,normalize(vec3(-.35,.9,.45))),0.);col+=th*vec3(.985,.992,.99)*l*sun(p+n,m)*mix(vec3(1.),vec3(.86,.93,.925),smoothstep(.5,.0,n.y));done=true;break;}
  if(K>2.5&&K<3.5){float F=.05+.9*pow(1.-c,5.);vec3 b=vec3(.035,.40,.365)*(.72+.45*max(n.y,0.));b+=vec3(.05,.30,.27)*pow(1.-c,2.);col+=th*(b*sun(p+n,m)+F*env(reflect(r,n))*.9);done=true;break;}
  float F=.035+.93*pow(1.-c,5.);float sh=k<2?sun(p+n*2.,m):1.;col+=th*F*env(reflect(r,n));if(n.y>.9)col+=th*vec3(.055)*sh;th*=(1.-F)*mix(1.,sh,n.y>.5?.85:.0);
  vec3 a=K>5.5?vec3(.030,.0035,.020):K>4.5?vec3(.0015,.012,.055):K>3.5?vec3(.0022,.036,.040):vec3(.00235,.00042,.00062);
  vec3 q=refract(r,n,1./1.5);p-=n*.7;r=q;bool ex=false;for(int b=0;b<6;b++){float u=0.;for(int i=0;i<48;i++){float d=-ob(p+r*u,m);if(d<.10&&i>0)break;u+=max(d,.25);}p+=r*u;th*=exp(-a*u);vec3 g=-normalize(nr(p));vec3 x=refract(r,g,1.5);if(dot(x,x)>.1){float cc=clamp(dot(r,-g),0.,1.);r=x;p-=g*.7;ex=true;break;}r=reflect(r,g);p+=g*.7;}
  if(!ex){col+=th*vec3(.42,.66,.63);done=true;break;}
  float u=.5;bool h=false;for(int i=0;i<70;i++){float d=map(p+r*u);if(d<.12){h=true;break;}u+=max(d,.2);if(u>2600.)break;}if(!h)break;p+=r*u;}
 if(!done){float a=clamp(dot(r,Fw),0.,1.);vec2 z=vec2(dot(p,R),-dot(p,U));col+=th*mix(env(r),back(clamp(z,vec2(0.),vec2(1440.,uH))),smoothstep(.72,.97,a));}
 col=min(col,vec3(1.25));col=col/(1.+max(col-.92,0.)*.8);o=vec4(col,1.);}`;
window.DRAW=async()=>{const c=document.getElementById('c'),s=1.5;c.width=W*s;c.height=H*s;const g=c.getContext('webgl2',{alpha:false,preserveDrawingBuffer:true,antialias:false}),p=g.createProgram();for(const[t,x]of[[g.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`],[g.FRAGMENT_SHADER,FSL]]){const k=g.createShader(t);g.shaderSource(k,x);g.compileShader(k);if(!g.getShaderParameter(k,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(k));g.attachShader(p,k)}g.linkProgram(p);g.useProgram(p);const u=n=>g.getUniformLocation(p,n);g.viewport(0,0,c.width,c.height);g.uniform1f(u('uS'),s);g.uniform1f(u('uH'),H);g.enable(g.SCISSOR_TEST);g.enable(g.BLEND);g.blendFunc(g.CONSTANT_ALPHA,g.ONE_MINUS_CONSTANT_ALPHA);
 const ct=.7431,ext=o=>.4226*.6691*o[3]+.9063*.6691*o[5]+o[4]*ct+8,B=125,J=[[-.25,-.25],[.25,.25],[.25,-.25],[-.25,.25]];
 for(let y=0;y<H;y+=B){const L=OB.filter(o=>o[2]+ext(o)>y-60&&o[2]-ext(o)<y+B+640).sort((a,b)=>a[2]-b[2]).slice(0,12),C=[],D=[],K=[];for(const o of L){C.push(o[1]*.9063,-o[2]/ct,o[1]*.4226,0);D.push(o[3],o[4],o[5],o[6]);K.push(o[7])}while(K.length<12){C.push(0,0,0,0);D.push(1,1,1,1);K.push(0)}
  g.uniform4fv(u('uC'),C);g.uniform4fv(u('uD'),D);g.uniform1fv(u('uK'),K);g.uniform1i(u('uN'),L.length);g.scissor(0,Math.floor((H-y-B)*s),W*s,Math.ceil(B*s)+1);
  for(let k=0;k<4;k++){g.blendColor(0,0,0,1/(k+1));g.uniform2f(u('uJ'),J[k][0],J[k][1]);g.drawArrays(g.TRIANGLES,0,3)}g.finish();const px=new Uint8Array(4);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);await new Promise(r=>setTimeout(r,4))}};'''
page('4-layers',css,b,js)
