css='''
:root{--bg:#050607;--ink:#f4f5f7;--sub:#a9aeb9;--glass:rgba(140,150,170,.13);--shade:rgba(0,0,0,.8);--f:5;--sat:1;--glow:.05;--r1:.8;--r2:.16;--r3:.05;--r4:.55;--red:#ff4a3a;--pap:#f7f8fa;--papi:#0e1014;--paps:#565c68;--papb:#0e1014;--papbt:#fff;--tl:rgba(255,255,255,.28)}
.pg{height:6040px;text-align:center}.abs,.pg>*{position:absolute}#c{left:0;top:0;width:1440px;height:6040px}
.top{left:56px;right:56px;top:34px;display:flex;font-size:18px;font-weight:600}.top a{margin-left:auto}
h1{left:0;right:0;top:128px;font-size:96px;letter-spacing:-.045em;line-height:1.03}.c{left:0;right:0;margin:0 auto;width:760px}.dy{font-size:19px;font-weight:600;color:var(--sub)}
.h{font-size:62px;font-weight:600;letter-spacing:-.04em;line-height:1.05;margin:8px 0 14px}.p{font-size:21px;line-height:1.45;color:var(--sub);letter-spacing:-.015em}
.big{font-size:168px;font-weight:600;letter-spacing:-.055em;line-height:1}.chip{display:inline-flex;height:72px;align-items:center;padding:0 34px;border-radius:36px;font-size:27px;font-weight:600;letter-spacing:-.025em;margin-top:22px}
.win{text-align:left;padding:0 10px 10px;border-radius:32px;margin-top:28px}.win .site{padding:38px 42px 40px;border-radius:23px}.win .site h3{font-size:50px;letter-spacing:-.04em}.win .site p{font-size:18px}.win .site .c{position:static;width:auto;margin:22px 0 0;font-size:16.5px}.win .site .c b{height:46px;border-radius:23px;padding:0 22px}
.br{text-align:left;padding:38px 44px 36px;border-radius:38px;margin-top:30px}.br .e{display:grid;grid-template-columns:104px 1fr;font-size:20.5px;padding:15px 0;border-top:1px solid rgba(255,255,255,.14)}.br .e span{color:var(--sub)}.br h3{font-size:50px;letter-spacing:-.04em;margin:10px 0 24px}
.red{color:var(--red)}.dl{display:grid;grid-template-columns:270px 1fr 330px;gap:36px;align-items:center;text-align:left;padding:24px 0}.dl b{font-size:29px;letter-spacing:-.03em;display:block;font-weight:600}.dl span{color:var(--sub);font-size:18px}
.sl{height:84px;border-radius:42px;position:relative;margin-top:36px}.sl i{position:absolute;left:10px;top:10px;height:64px;border-radius:32px;width:470px;background:#f4f5f7}.sl u{position:absolute;top:10px;left:416px;width:64px;height:64px;border-radius:50%;background:#fff;box-shadow:0 4px 18px rgba(0,0,0,.45),inset 0 0 0 1px rgba(0,0,0,.06)}.sc{display:grid;grid-template-columns:repeat(3,1fr);margin-top:22px;text-align:left}.sc b{font-size:52px;letter-spacing:-.045em;font-weight:600}.sc span{font-size:18px;color:var(--sub);display:block}
.ask{height:88px;border-radius:44px;display:flex;align-items:center;justify-content:space-between;padding:0 14px 0 36px;font-size:22px;color:var(--sub);margin-top:34px}.ask b{background:#f4f5f7;color:#0b0c0f;height:60px;border-radius:30px;display:flex;align-items:center;padding:0 30px;font-weight:600;font-size:20px}
'''
import math
def mini(f,col):
    r='';n=46
    for k in range(n):
        h=max(3,f(k/n)*62);r+=f'<rect x="{k*11.4:.1f}" y="{35-h/2:.1f}" width="5.6" height="{h:.1f}" rx="2.8"/>'
    return f'<svg viewBox="0 0 524 70" width="524" height="70" fill="{col}">{r}</svg>'
w=lambda k:abs(math.sin(k*41)*math.cos(k*17.3))
A=mini(lambda t:.25+.75*w(t+.1),'#f4f5f7');B_=mini(lambda t:(.25+.75*w(t+.3))*(1-.72*max(0,t-.35)/.65),'#f4f5f7');C_=mini(lambda t:(.3+.7*w(t+.2)) if t<.34 else (.34 if int(t*46) in(29,30,36,37,42,43,44) else 0),'#ff4a3a')
b=f'''<canvas id="c"></canvas><div class="top"><span>Churnaut</span><a>{RQ}</a></div>
<h1>Your CRM knows who they are.<br>Your website should too.</h1><p class="p c" style="top:352px;width:680px">This is one sample deal, shown as sound. Scroll and listen to what happens when someone notices it going quiet.</p>
<div class="c" style="top:940px"><div class="dy">Tuesday</div><div class="h">You email Theo a link that’s only his.</div><p class="p">When it’s clicked, you know who it was meant for. No guessing from IP addresses.</p><span class="lg chip">yoursite.com/theo</span></div>
<div class="c" style="top:1500px;width:800px"><div class="dy">Wednesday</div><div class="h">He clicks. Your website talks to him.</div><div class="lg win" data-b="42" data-s="80"><div class="bar"><span class="tl"><i></i><i></i><i></i></span><span class="url">yoursite.com/theo</span><span style="width:52px"></span></div><div class="pap site"><div class="e">For Salt & Fennel</div><h3>Cover Friday night before Friday.</h3><p>Post the shift once. The right people see it first, and you know who said yes before service.</p><div class="c"><b>Build a Friday rota</b><span>15 minutes with Ana</span></div></div></div><p class="p" style="margin-top:26px">Your rules changed the headline, copy, button and calendar.<br>One snippet on the site you already have. No rebuild.</p></div>
<div class="big" style="left:0;right:0;top:2760px">Then nothing.</div><p class="p c" style="top:2950px;font-size:24px">Two days. Five days. Nine days. Your CRM says “no reply”.</p>
<div class="c" style="top:3330px;width:900px"><div class="h red" style="font-size:74px;margin:0">Except he came back.</div><p class="p" style="margin-top:12px;font-size:24px">Four visits to your pricing page. Too quiet for you to notice.</p></div>
<div class="c" style="top:3700px;width:800px"><div class="h">Scout AI noticed.</div><p class="p">It reads your CRM and your website visits together, and shows its evidence.</p><div class="lg br" data-b="46" data-s="90"><div class="row" style="gap:11px;font-size:18px;font-weight:600"><i class="dot r"></i>Theo, Salt & Fennel, $9,600</div><h3>Gone quiet, but still looking.</h3><div class="e"><span>CRM</span>No reply in 12 days. The quote ends Thursday.</div><div class="e"><span>Site</span>Opened your pricing page four times this week.</div><div class="e"><span>Pressure</span><b>Price</b></div><div class="e"><span>Do now</span><b>Send Theo the one-kitchen price today.</b></div></div></div>
<div class="c" style="top:4650px;width:1200px"><div class="h" style="margin-bottom:26px">Every deal has a sound. Scout hears all of them.</div>
<div class="dl"><div><b>Copperleaf Dental</b><span>Healthy</span></div>{A}<div><b style="font-size:21px">Moving well</b><span>Leave it alone.</span></div></div><div class="dl"><div><b>Kestrel Lifts</b><span>Warning</span></div>{B_}<div><b style="font-size:21px">Comparing you with someone else</b><span>Send one page on where you differ.</span></div></div><div class="dl"><div><b>Salt & Fennel</b><span class="red">Red</span></div>{C_}<div><b style="font-size:21px">Gone quiet, but still looking</b><span>Send the one-kitchen price today.</span></div></div></div>
<div class="c" style="top:5160px;width:1000px"><p class="p" style="font-size:27px;color:#f4f5f7">Listens to HubSpot, Pipedrive, Zoho and Close.</p><div class="lg sl" data-b="40" data-s="80"><i></i><u></u></div><div class="sc"><div><b>$199</b><span>a month, Starter, HubSpot only</span></div><div style="text-align:center"><b>$399</b><span>a month, Growth</span></div><div style="text-align:right"><b>$799</b><span>a month, Pro</span></div></div></div>
<div class="c" style="top:5640px;width:760px"><div class="h" style="font-size:78px">Don’t let them go quiet.</div><div class="lg ask">Work email<b>{RQ}</b></div></div>'''
js='''const W=1440,H=6040,PT=23,N=Math.floor(H/PT);
const FSQ=`#version 300 es
precision highp float;out vec4 o;uniform float uS,uH;uniform sampler2D uT;
float cap(vec2 p,float a,float b,float r){float c=clamp(p.x,a+r,max(b-r,a+r));return length(p-vec2(c,p.y*0.))-r;}
void main(){vec2 p=vec2(gl_FragCoord.x,uH*uS-gl_FragCoord.y)/uS;float i=floor(p.y/23.),y=p.y-(i+.5)*23.;vec4 t=texelFetch(uT,ivec2(int(i),0),0),pv=texelFetch(uT,ivec2(max(int(i)-1,0),0),0),nx=texelFetch(uT,ivec2(int(i)+1,0),0);
 float x=p.x-720.;float s=sign(x);float a=t.x,b=x<0.?t.y:t.z,red=t.w;float ax=abs(x);
 float gy=p.y/23.-.5,gi=floor(gy),gf=gy-gi;vec3 c=vec3(.019,.022,.028);
 /* light spilling from the loud parts */
 float L=0.,Rr=0.,w=0.;for(int k=-9;k<=9;k++){vec4 q=texelFetch(uT,ivec2(clamp(int(i)+k,0,${N-1}),0),0);float g=exp(-float(k*k)/26.);float m=(q.y+q.z)*.5-q.x,mid=(q.x+q.x+m)*.5;L+=g*m*exp(-pow((ax-mid)/(m*.62+70.),2.));Rr+=g*m*q.w;w+=g*m;}
 float gl=L/9500.;float rr=w>1.?Rr/w:0.;vec3 hue=mix(vec3(.62,.70,.86),vec3(1.,.17,.11),rr);c+=hue*gl*.34;
 float r=min(8.2,max((b-a)*.5,2.6));float d;{float u=clamp(ax,a+r,max(b-r,a+r));d=length(vec2(ax-u,y))-r;}
 float cv=smoothstep(.6,-.6,d);if(cv>0.){float e=clamp(1.+d/r,0.,1.);float yn=clamp(y/r,-1.,1.),z=sqrt(max(1.-yn*yn,0.));float loud=clamp((b-a)/560.,0.,1.);float al=clamp((ax-a)/max(b-a,1.),0.,1.);
  vec3 h=mix(vec3(.80,.86,.97),vec3(1.,.20,.13),red);vec3 body=h*(.10+.52*loud*pow(1.-al,.7)+.12*loud);body*=.55+.75*smoothstep(-.9,.9,yn);
  body+=h*.55*pow(max(yn,0.),4.)*(.25+loud);body+=vec3(1.)*exp(-pow((yn+.52)/.15,2.))*(.30+.62*loud);body+=mix(vec3(1.),h,.5)*smoothstep(.72,1.,e)*(.16+.36*loud);
  float tip=smoothstep(14.,0.,b-ax);body+=mix(vec3(1.),h,.4)*tip*(.18+.5*loud)*z;
  vec3 ir=clamp(1.-abs(vec3(fract(e*1.0))-vec3(.86,.92,.98))*14.,0.,1.);body+=ir*.12*loud*(1.-red);if(b-a<8.)body=h*mix(.36,.95,red);c=mix(c,body,cv);}
 float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);c=c/(1.+max(max(c.r,max(c.g,c.b))-.85,0.)*.6);o=vec4(c+(n-.5)/170.,1.);}`;
window.DRAW=()=>{const c=document.getElementById('c'),s=1.5;c.width=W*s;c.height=H*s;const g=c.getContext('webgl2',{alpha:false,preserveDrawingBuffer:true}),p=g.createProgram();for(const[t,x]of[[g.VERTEX_SHADER,`#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`],[g.FRAGMENT_SHADER,FSQ]]){const k=g.createShader(t);g.shaderSource(k,x);g.compileShader(k);if(!g.getShaderParameter(k,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(k));g.attachShader(p,k)}g.linkProgram(p);g.useProgram(p);
 const S=(a,b,x)=>{x=Math.min(Math.max((x-a)/(b-a),0),1);return x*x*(3-2*x)},hu=(a,b,c,d,y)=>Math.min(S(a,b,y),1-S(c,d,y)),R=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
 const D=new Float32Array(N*4);for(let i=0;i<N;i++){const y=(i+.5)*PT;
  /* how far the words push the sound apart, and how loud it is */
  const gap=Math.max(560*hu(-200,-100,430,520,y),430*hu(850,960,1290,1380,y),452*hu(1400,1500,2340,2440,y),640*hu(2690,2760,3010,3060,y),520*hu(3270,3330,3490,3560,y),452*hu(3620,3700,4460,4540,y),9999*hu(4600,4640,5560,5600,y),470*hu(5560,5620,5900,5960,y));
  let l=0;l=Math.max(l,1.*hu(480,680,740,960,y),.42*hu(900,1000,1250,1420,y),.95*hu(1360,1600,2150,2420,y),1.*hu(2360,2440,2470,2660,y),.0);l*=y>2440?1-S(2470,2690,y):1;
  let red=0;for(const b of[3090,3170,3215,3290]){}
  const blip=[3104,3150,3196,3242].some(v=>Math.abs(y-v)<12);if(blip){l=.34;red=1}if(y>3560&&y<4560){red=1;l=.62*hu(3560,3760,4300,4560,y)}if(y>5560){l=.9*S(5560,5760,y)}
  const v=.30+.70*Math.pow(Math.abs(Math.sin(i*.61)*Math.cos(i*.23+1.))*.8+R(i)*.35,.9),v2=.30+.70*Math.pow(Math.abs(Math.sin(i*.61+.2)*Math.cos(i*.23+1.1))*.8+R(i+900)*.35,.9);
  const a=Math.min(gap,2000)+(gap>20?14:3),mx=704-a,sp=x=>Math.max(5.2,x*mx*Math.min(l*1.05,1));D[i*4]=a;D[i*4+1]=a+(gap<20&&l<.02?5.2:sp(Math.min(v,1)));D[i*4+2]=a+(gap<20&&l<.02?5.2:sp(Math.min(v2,1)));D[i*4+3]=red}
 const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA32F,N,1,0,g.RGBA,g.FLOAT,D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST);g.viewport(0,0,c.width,c.height);g.uniform1f(g.getUniformLocation(p,'uS'),s);g.uniform1f(g.getUniformLocation(p,'uH'),H);g.drawArrays(g.TRIANGLES,0,3);g.finish()};'''
page('3-quiet',css,b,js)
