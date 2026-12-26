/* ---------- samples: every name, company, deal and visit is invented ---------- */
const PEOPLE={
 any:{n:'Anyone',url:'yoursite.com',eb:'Welcome',h:'Scheduling software for modern teams.',p:'Everything you need to plan, manage and optimise your workforce, all in one place.',cta:'Book a demo',cal:'45 minutes with sales',cs:'Next available rep',s0:'Mon 09:00',s1:'Mon 13:00',s2:'Tue 15:30'},
 nora:{n:'Nora',co:'Copperleaf Dental',url:'yoursite.com/nora',eb:'For Copperleaf Dental',h:'Fill tomorrow’s empty chairs tonight.',p:'When a patient cancels, the next one on the list gets the slot. Your front desk never picks up the phone.',cta:'See a clinic day',cal:'20 minutes with Sam',cs:'Looks after clinics',s0:'Tue 08:30',s1:'Tue 17:00',s2:'Wed 12:15',
  d:{st:'healthy',lab:'Healthy',amt:'$18,000',why:'Moving well. Leave it alone.',pr:'Pressure: low',ev:[['CRM','Replied yesterday and added her practice manager'],['CRM','Next call is booked for Tuesday'],['Site','Read the setup page right after your last call']],doo:'Nothing today. Keep Tuesday’s call.',when:'Scout will tell you if that changes.'}},
 theo:{n:'Theo',co:'Salt & Fennel',url:'yoursite.com/theo',eb:'For Salt & Fennel',h:'Cover Friday night before Friday.',p:'Post the shift once. The right people see it first, and you see who said yes before service.',cta:'Build a Friday rota',cal:'15 minutes with Ana',cs:'Works with restaurants',s0:'Mon 15:00',s1:'Tue 15:30',s2:'Wed 10:00',
  d:{st:'red',lab:'Red',amt:'$9,600',why:'Gone quiet, but still looking.',pr:'Pressure: price',ev:[['CRM','No reply in 12 days. The quote ends Thursday'],['Site','Opened your pricing page four times this week'],['Site','Has not opened the calendar']],doo:'Send Theo the one-kitchen price today.',when:'Before the quote ends on Thursday.'}},
 priya:{n:'Priya',co:'Kestrel Lifts',url:'yoursite.com/priya',eb:'For Kestrel Lifts',h:'Send the right engineer the first time.',p:'Skills, location and parts on one board, so nobody drives out to the same lift twice.',cta:'Plan a service day',cal:'30 minutes with Joel',cs:'Works with field teams',s0:'Wed 09:00',s1:'Thu 11:30',s2:'Fri 14:00',
  d:{st:'warning',lab:'Warning',amt:'$24,500',why:'Comparing you with someone else.',pr:'Pressure: competition',ev:[['CRM','Asked for a feature list, then slowed down'],['Site','Opened your comparison page twice this week'],['Site','Came back to the security page on Monday']],doo:'Send one page on where you differ.',when:'Before Friday’s call.'}}
};
const WHO=['nora','theo','priya'];
/* ---------- helpers ---------- */
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)];
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*x*(x*(x*6-15)+10)},pi=Math.PI;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,RT_=matchMedia('(prefers-reduced-transparency: reduce)').matches;
function track(k){const n=k.length,m=[],s=[];for(let i=0;i<n-1;i++)s.push((k[i+1][1]-k[i][1])/(k[i+1][0]-k[i][0]));for(let i=0;i<n;i++)m[i]=i&&i<n-1?(s[i-1]*s[i]<=0?0:2*s[i-1]*s[i]/(s[i-1]+s[i])):0;
 return t=>{if(t<=k[0][0])return k[0][1];if(t>=k[n-1][0])return k[n-1][1];let i=0;while(t>k[i+1][0])i++;const h=k[i+1][0]-k[i][0],u=(t-k[i][0])/h,u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*k[i][1]+(u3-2*u2+u)*h*m[i]+(-2*u3+3*u2)*k[i+1][1]+(u3-u2)*h*m[i+1]}}
class Spr{constructor(v,w=9,z=1){this.v=v;this.t=v;this.d=0;this.w=w;this.z=z}step(dt){for(let n=Math.max(1,Math.ceil(dt/.008)),h=dt/n;n--;){this.d+=((this.t-this.v)*this.w*this.w-2*this.z*this.w*this.d)*h;this.v+=this.d*h}return this.v}set(v){this.v=this.t=v;this.d=0}}
/* ---------- gl ---------- */
const cv=$('#gl');let gl=null;try{gl=/nogl/.test(location.search)?null:cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'})}catch(e){}
if(!gl)D.documentElement.classList.add('nogl');if(RT_)D.documentElement.classList.add('solid');
const H3=`#version 300 es
precision highp float;precision highp int;precision highp sampler2DArray;
`;
function prog(vs,fs){const p=gl.createProgram();[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]].forEach(([t,s])=>{const o=gl.createShader(t);gl.shaderSource(o,H3+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o)+s.split('\n').map((l,i)=>(i+4)+' '+l).slice(0,0).join('\n'));gl.attachShader(p,o)});gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));const c={};
 const L=n=>n in c?c[n]:(c[n]=gl.getUniformLocation(p,n));
 return{p,use(){gl.useProgram(p);return this},f(n,...v){const l=L(n);if(l)gl['uniform'+v.length+'f'](l,...v);return this},i(n,v){gl.uniform1i(L(n),v);return this},v(n,s,a){const l=L(n);if(l)gl['uniform'+s+'fv'](l,a);return this},m(n,a){gl.uniformMatrix4fv(L(n),false,a);return this},t(n,u,x,k){gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(k||gl.TEXTURE_2D,x);gl.uniform1i(L(n),u);return this}}}
const VSF=`out vec2 vUv;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);vUv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
const tri=()=>{gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLES,0,3)};
class Target{constructor(o={}){this.o=o;this.w=0}size(w,h){w=Math.max(2,w|0);h=Math.max(2,h|0);if(w===this.w&&h===this.h)return;this.free();this.w=w;this.h=h;const o=this.o,F=o.hdr?gl.RGBA16F:gl.RGBA8,n=o.mips===false?1:Math.floor(Math.log2(Math.max(w,h)))+1;
  this.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.tex);gl.texStorage2D(gl.TEXTURE_2D,n,F,w,h);[[gl.TEXTURE_MIN_FILTER,n>1?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(a=>gl.texParameteri(gl.TEXTURE_2D,...a));
  this.fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,this.fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,this.tex,0);
  if(o.ms){this.mf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,this.mf);this.rb=[gl.createRenderbuffer(),gl.createRenderbuffer()];gl.bindRenderbuffer(gl.RENDERBUFFER,this.rb[0]);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,4,F,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,this.rb[0]);gl.bindRenderbuffer(gl.RENDERBUFFER,this.rb[1]);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,4,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,this.rb[1])}}
 bind(){gl.bindFramebuffer(gl.FRAMEBUFFER,this.mf||this.fb);gl.viewport(0,0,this.w,this.h)}
 resolve(mips=true){if(this.mf){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,this.mf);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,this.fb);gl.blitFramebuffer(0,0,this.w,this.h,0,0,this.w,this.h,gl.COLOR_BUFFER_BIT,gl.NEAREST)}if(mips&&this.o.mips!==false){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.tex);gl.generateMipmap(gl.TEXTURE_2D)}}
 free(){if(!this.w)return;gl.deleteTexture(this.tex);gl.deleteFramebuffer(this.fb);if(this.mf){gl.deleteFramebuffer(this.mf);this.rb.forEach(r=>gl.deleteRenderbuffer(r))}}}
/* column-major matrices */
const M4={persp(f,a,n,r){const t=1/Math.tan(f/2);return[t/a,0,0,0,0,t,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0]},mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[r+4]*b[c*4+1]+a[r+8]*b[c*4+2]+a[r+12]*b[c*4+3];return o}};
const V={sub:(a,b)=>a.map((x,i)=>x-b[i]),add:(a,b)=>a.map((x,i)=>x+b[i]),mul:(a,s)=>a.map(x=>x*s),dot:(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm:a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)}};
/* camera: eye, look-at, fov, and where on screen the look-at point sits (sx,sy in -1..1) */
function camera(eye,at,fov,sx=0,sy=0,near=.05,far=200){const F=V.norm(V.sub(at,eye)),R=V.norm(V.cross(F,[0,1,0])),U=V.cross(R,F),a=vw/vh,t=Math.tan(fov/2),P=M4.persp(fov,a,near,far);P[8]=-sx;P[9]=-sy;
 const W=new Float32Array([R[0],U[0],-F[0],0,R[1],U[1],-F[1],0,R[2],U[2],-F[2],0,-V.dot(R,eye),-V.dot(U,eye),V.dot(F,eye),1]),vp=M4.mul(P,W);
 return{eye,F,R,U,lens:[t*a,t,sx,sy],vp,at:p=>{const w=vp[3]*p[0]+vp[7]*p[1]+vp[11]*p[2]+vp[15];return[(vp[0]*p[0]+vp[4]*p[1]+vp[8]*p[2]+vp[12])/w*.5*vw+vw/2,vh/2-(vp[1]*p[0]+vp[5]*p[1]+vp[9]*p[2]+vp[13])/w*.5*vh,w]}}}
const camU=(P,c)=>P.f('uEye',...c.eye).f('uF',...c.F).f('uR_',...c.R).f('uU',...c.U).f('uLens',...c.lens);
const RAY=`uniform vec3 uEye,uF,uR_,uU;uniform vec4 uLens;vec3 ray(vec2 uv){vec2 n=uv*2.-1.;return normalize(uF+uR_*(n.x-uLens.z)*uLens.x+uU*(n.y-uLens.w)*uLens.y);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
`;
/* ---------- the glass: one quad per group; shapes in a group flow into each other ---------- */
const GN=5,MATS={regular:{tint:[1,1,1,.62],frost:22,bev:18,edge:.8,sh:.16,sat:1.5},clear:{tint:[1,1,1,.10],frost:3,bev:20,edge:1,sh:.14,sat:1.25},page:{tint:[1,1,1,.93],frost:18,bev:12,edge:.9,sh:.24,sat:1.2}};
const FSB=`in vec2 vUv;out vec4 o;uniform sampler2D uS;uniform float uT;void main(){vec3 c=textureLod(uS,vUv,0.).rgb;float g=fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453);o=vec4(c+(g-.5)/170.,1.);}`;
const VSG=`uniform vec4 uBox;uniform vec2 uCss;out vec2 p;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);p=mix(uBox.xy,uBox.zw,q);gl_Position=vec4(p.x/uCss.x*2.-1.,1.-p.y/uCss.y*2.,0.,1.);}`;
const FSG=`in vec2 p;out vec4 o;uniform sampler2D uS;uniform vec2 uCss;uniform float uPx,uK,uTm,uLo;uniform vec2 uL;uniform int uN;uniform vec4 uR[${GN}],uP[${GN}],uC[${GN}],uE[${GN}];uniform vec3 uShC;
vec3 sd(vec2 v,vec2 b,float r){vec2 s=vec2(v.x<0.?-1.:1.,v.y<0.?-1.:1.),w=abs(v)-(b-r);if(w.x>0.&&w.y>0.){vec2 a=w/r,a2=a*a;float n=pow(dot(a2*sqrt(sqrt(a)),vec2(1.)),.4);return vec3((n-1.)*r,s*normalize(a*sqrt(sqrt(a))+1e-5));}return w.x>w.y?vec3(w.x-r,s.x,0.):vec3(w.y-r,0.,s.y);}
vec2 uvo(vec2 q){return clamp(vec2(q.x/uCss.x,1.-q.y/uCss.y),.001,.999);}
vec3 spec(float s){return clamp(1.-abs(vec3(s)-vec3(.17,.5,.83))*vec3(2.7,2.9,2.7),0.,1.);}
void main(){
 float d=1e5,ds=1e5;vec2 g=vec2(0.,1.);vec4 P=vec4(0.),C=vec4(0.),E=vec4(0.);
 for(int i=0;i<uN;i++){vec3 s=sd(p-uR[i].xy,uR[i].zw,uP[i].x);float k=d>1e4?1.:max(uK,1.),h=max(k-abs(d-s.x),0.)/k,m=h*h*k*.25,n=h*.5,t=d<s.x?n:1.-n;d=min(d,s.x)-m;g=mix(g,s.yz,t);P=mix(P,uP[i],t);C=mix(C,uC[i],t);E=mix(E,uE[i],t);
  vec2 b=abs(p-uR[i].xy-vec2(0.,uP[i].y*.55))-uR[i].zw+uP[i].x;ds=min(ds,length(max(b,0.))+min(max(b.x,b.y),0.)-uP[i].x);}
 g=normalize(g+1e-5);float pr=P.w,cov=smoothstep(.55,-.55,d*uPx)*smoothstep(0.,.22,pr);
 float sh=(exp(-max(ds,0.)/19.)*.8+exp(-max(ds,0.)/4.)*.2)*E.y*pr*smoothstep(66.,24.,ds);
 if(cov<=0.){o=vec4(uShC*sh,sh);return;}
 float B=max(P.y,1.),e=1.-clamp(-d/B,0.,1.),z=sqrt(max(1.-e*e,0.));
 float bend=(1.-pow(1.-pow(e,2.6),.42))*B*1.55*pr;float fr=P.z*pr*(1.-.72*smoothstep(.2,1.,e)),lod=log2(max(fr*uPx*uLo*.42,1.));int N=fr>1.5||e>.05?12:5;vec3 c=vec3(0.),w=vec3(0.);
 for(int i=0;i<N;i++){float q=(float(i)+.5)/float(N),a=float(i)*2.39996,r=sqrt(q)*fr;vec3 sw=spec(q);vec2 u=p-g*bend*(1.+(q-.5)*.42)+vec2(cos(a),sin(a))*r;c+=textureLod(uS,uvo(u),lod).rgb*sw;w+=sw;}
 c/=w;float y=dot(c,vec3(.3,.59,.11));c=max(mix(vec3(y),c,mix(1.,E.w,pr)),0.);
 c=mix(c,C.rgb,C.a*pr*(1.-.45*smoothstep(.35,1.,e)));
 float li=dot(g,uL),rim=smoothstep(1.5,.25,-d)*(.28+.72*pow(abs(li),1.7)),inn=smoothstep(.35,1.,e)*pow(max(li,0.),2.)*.32+smoothstep(.5,1.,e)*pow(max(-li,0.),2.)*.20;
 c+=vec3(1.)*(rim*.9+inn)*E.x*pr;c*=1.-smoothstep(3.6,1.4,-d)*smoothstep(.4,1.6,-d)*.10*pr;c+=vec3(E.z)*(1.-e*.5);
 o=vec4(c*cov+uShC*sh*(1.-cov),cov+sh*(1.-cov));}`;
let vw=innerWidth,vh=innerHeight,nar=false,dpr=1,q=1,time=0,T=0,scr,PB,PG,els=[],LOOK=null,lightDir=[-.55,-.83],SHC=[0,0,0],K=26;
const scene=new Target({ms:0});
function measure(){els.forEach(e=>{const n=e.el;e.x=n.offsetLeft;e.y=n.offsetTop;e.w=n.offsetWidth;e.h=n.offsetHeight;if(e.g){const r=getComputedStyle(n);e.r=Math.min(parseFloat(r.borderTopLeftRadius)||0,e.w/2,e.h/2)}})}
function setup(){els=$$('#stage .el').map(el=>{const e={el,t:(el.dataset.t||'-2 -1 99 100').split(' ').map(Number),g:el.classList.contains('g'),grp:el.dataset.g||null,m:{...MATS[el.dataset.m||'regular']},dy:+(el.dataset.y||34),ox:0,oy:0,s:1,p:0,k:1,glow:0};el._e=e;return e})}
function resize(){vw=innerWidth;vh=innerHeight;nar=vw<=820;D.documentElement.classList.toggle('nar',nar);dpr=Math.min(devicePixelRatio||1,2);cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr);$('#track').style.height=(LOOK.len+1)*vh+'px';measure();LOOK.layout&&LOOK.layout();LAYERS.forEach(l=>l.dirty=true);$$('.seg').forEach(s=>s._fit&&s._fit(true))}
const vis=(e,t)=>{const a=e.t;return t<=a[0]||t>=a[3]&&a[2]<99?0:Math.min(ss(a[0],a[1],t),1-ss(a[2],a[3],t))};
function place(){for(const e of els){const inn=T<(e.t[1]+e.t[2])/2,p=cl(vis(e,T)*e.k);e.p=p;const st=e.el.style;if(p<.004){if(e.on!==0){st.visibility='hidden';e.on=0}continue}if(e.on!==1){st.visibility='visible';e.on=1}
  const off=RM?0:(1-p)*(inn?e.dy:-e.dy*.7),s=e.s*(e.g&&!RM?mix(.94,1,p):1);e.X=e.x+e.ox;e.Y=e.y+e.oy+off;e.S=s;st.transform=`translate3d(${e.ox.toFixed(2)}px,${(e.oy+off).toFixed(2)}px,0) scale(${s.toFixed(4)})`;const o=e.g?ss(.3,1,p):p;st.opacity=o.toFixed(3);st.pointerEvents=p>.6?'auto':'none'}}
function glassPass(){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);PB.use().t('uS',0,scene.tex).f('uT',(time*61)%97);tri();if(RT_)return;
 const G=new Map();for(const e of els){if(!e.g||e.p<.004)continue;const k=e.grp||e;(G.get(k)||G.set(k,[]).get(k)).push(e)}
 gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);PG.use().t('uS',0,scene.tex).f('uCss',vw,vh).f('uPx',dpr).f('uLo',scene.w/cv.width).f('uL',...lightDir).f('uK',K).f('uShC',...SHC);
 for(const L of G.values()){const R=[],P=[],C=[],E=[];let x0=1e5,y0=1e5,x1=-1e5,y1=-1e5;L.slice(0,GN).forEach(e=>{const hw=e.w*e.S/2,hh=e.h*e.S/2,cx=e.X+e.w/2,cy=e.Y+e.h/2,m=e.m;R.push(cx,cy,hw,hh);P.push(Math.max(e.r*e.S,2),Math.min(m.bev,Math.min(hw,hh)),m.frost,e.p);C.push(...m.tint);E.push(m.edge,m.sh,e.glow,m.sat);x0=Math.min(x0,cx-hw);y0=Math.min(y0,cy-hh);x1=Math.max(x1,cx+hw);y1=Math.max(y1,cy+hh)});
  while(R.length<GN*4){R.push(-9e3,-9e3,1,1);P.push(1,1,0,0);C.push(0,0,0,0);E.push(0,0,0,0)}
  PG.f('uBox',x0-70,y0-60,x1+70,y1+84).i('uN',Math.min(L.length,GN)).v('uR',4,R).v('uP',4,P).v('uC',4,C).v('uE',4,E);gl.bindVertexArray(null);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 gl.disable(gl.BLEND)}
/* ---------- type behind glass: real page text, painted into a texture so the liquid can bend it ---------- */
class Layer{constructor(sel){this.sel=sel;this.c=D.createElement('canvas');this.k=this.c.getContext('2d',{alpha:false});this.dirty=true;this.a=0}
 paint(){this.dirty=false;const s=dpr,W=Math.round(vw*s),H=Math.round(vh*s),c=this.c,k=this.k;if(c.width!==W||c.height!==H){c.width=W;c.height=H}k.setTransform(1,0,0,1,0,0);k.fillStyle='#000';k.fillRect(0,0,W,H);k.setTransform(s,0,0,s,0,0);k.textBaseline='alphabetic';k.fontKerning='normal';
  $$(this.sel).forEach(root=>{$$('[data-pill]',root).forEach(e=>{const r=e.getBoundingClientRect(),v=+e.dataset.pill;k.fillStyle=`rgba(255,255,255,${v})`;k.beginPath();k.roundRect(r.left,r.top,r.width,r.height,Math.min(r.height/2,parseFloat(getComputedStyle(e).borderTopLeftRadius)||0));k.fill()});
   const w=D.createTreeWalker(root,NodeFilter.SHOW_TEXT),g=D.createRange();let n;while(n=w.nextNode()){const t=n.data;if(!t.trim())continue;const st=getComputedStyle(n.parentElement),al=st.getPropertyValue('--a').trim()||'1';k.font=`${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;k.letterSpacing=st.letterSpacing==='normal'?'0px':st.letterSpacing;const asc=k.measureText('Hg').fontBoundingBoxAscent;k.fillStyle=`rgba(255,255,255,${al})`;
    for(const m of t.matchAll(/\S+/g)){g.setStart(n,m.index);g.setEnd(n,m.index+m[0].length);const r=g.getClientRects()[0];if(r)k.fillText(m[0],r.left,r.top+asc)}}});
  if(!gl)return;if(!this.tex){this.tex=gl.createTexture()}gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(a=>gl.texParameteri(gl.TEXTURE_2D,...a))}}
const LAYERS=[];const layer=s=>{const l=new Layer(s);LAYERS.push(l);return l};
/* ---------- text that changes, pickers ---------- */
function swap(el,txt,i=0){const now=el.querySelector(':scope>.in');if(now&&now.textContent===txt)return;$$(':scope>span',el).forEach(c=>{if(c.className!=='out'){c.className='out';c.setAttribute('aria-hidden','true');setTimeout(()=>c.remove(),1100)}});const n=D.createElement('span');n.textContent=txt;n.className='in'+(now?'':' first');n.style.setProperty('--i',i);el.append(n);if(now){el.classList.add('mv');clearTimeout(el._mv);el._mv=setTimeout(()=>el.classList.remove('mv'),950)}}
let siteNow='';function setSite(k){if(siteNow===k)return;siteNow=k;const P=PEOPLE[k];$$('[data-f]').forEach(e=>e.textContent=P[e.dataset.f]);LAYERS.forEach(l=>{if($(l.sel+' [data-f]'))l.dirty=true})}
let dealNow='';function setDeal(k){if(dealNow===k)return;dealNow=k;const P=PEOPLE[k],d=P.d;$$('[data-d]').forEach(e=>{const f=e.dataset.d;e.textContent=f==='co'?P.co+', '+d.amt:f[0]==='e'&&f.length===3?d.ev[+f[2]][f[1]==='t'?0:1]:f==='st'?d.lab+'. '+d.pr+'.':f==='now'?'Now: '+d.doo[0].toLowerCase()+d.doo.slice(1):f==='sees'?P.sees:f==='says'?P.says:d[f]});LAYERS.forEach(l=>{if($(l.sel+' [data-d]'))l.dirty=true})}
function seg(el,cb){const bs=$$('button',el),th=D.createElement('i');th.className='th';el.prepend(th);const X=new Spr(0,15,.72),W=new Spr(10,15,.8);let cur=bs.find(b=>b.getAttribute('aria-pressed')==='true')||bs[0];
 el._fit=j=>{X.t=cur.offsetLeft;W.t=cur.offsetWidth;if(j){X.set(X.t);W.set(W.t)}};el._step=dt=>{if(Math.abs(X.d)+Math.abs(X.t-X.v)+Math.abs(W.t-W.v)<.02&&el._done)return;X.step(dt);W.step(dt);const st=cl(Math.abs(X.d)/900,0,.35);th.style.width=W.v*(1+st)+'px';th.style.transform=`translateX(${X.v-W.v*st/2}px) scaleY(${1-st*.35})`;el._done=0};
 el._set=k=>{const b=bs.find(b=>b.dataset.k===k);if(!b||b===cur)return;cur=b;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));el._fit(RM)};bs.forEach(b=>b.onclick=()=>{el._set(b.dataset.k);cb(b.dataset.k)})}
/* ---------- pointer, scroll, loop ---------- */
const ptr={x:0,y:0,tx:0,ty:0};addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){ptr.tx=e.clientX/vw*2-1;ptr.ty=e.clientY/vh*2-1}},{passive:true});
const sT=new Spr(0,8.5,1);let last=0,slow=0,fast=0,ready=false;const goTo=(t,j)=>scrollTo({top:t*vh,behavior:j||RM?'auto':'smooth'});
function rest(t){return LOOK.rest.reduce((a,b)=>Math.abs(b-t)<Math.abs(a-t)?b:a)}
function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000;last=now;const dt=Math.min(raw,.05);if(!RM)time+=dt;
 const tg=cl(scrollY/vh,0,LOOK.len);if(RM){sT.set(rest(tg))}else{sT.t=tg;sT.step(dt)}T=sT.v;ptr.x+=(ptr.tx-ptr.x)*(1-Math.exp(-dt*4));ptr.y+=(ptr.ty-ptr.y)*(1-Math.exp(-dt*4));
 $$S.forEach(s=>s._step(dt));LOOK.frame(dt);place();txs.forEach(x=>{const v=vis(x,T),o=v>.02;x.a=v;if(x.o!==o){x.o=o;x.el.style.visibility=o?'visible':'hidden'}if(!gl)x.el.style.opacity=v});if(!gl)D.documentElement.classList.toggle('nn',T>2.05);if(gl){let b=1;for(const l of LAYERS)if(l.dirty&&b){l.paint();b=l.now?1:0}}
 if(gl&&!gl.isContextLost()){const r=LOOK.res?LOOK.res():1.5;scene.size(vw*Math.min(dpr,r)*q,vh*Math.min(dpr,r)*q);LOOK.draw();glassPass()}
 if(raw>.021&&raw<.2){if(++slow>14){slow=0;if(q>.5){q=Math.max(.5,q*.84)}}}else if(slow>0)slow-=.25}
let $$S=[],txs=[];const tx=s=>txs.find(x=>x.el.matches(s)).a;
function start(L){LOOK=L;setup();txs=$$('.tx').map(el=>({el,t:el.dataset.t.split(' ').map(Number)}));setSite('any');setDeal('theo');if(gl){PB=prog(VSF,FSB);PG=prog(VSG,FSG);L.init&&L.init();cv.addEventListener('webglcontextlost',e=>{e.preventDefault();D.documentElement.classList.add('nogl')})}
 setSite('nora');$$('.seg').forEach(s=>seg(s,k=>L.pick(k,s)));$$S=$$('.seg');resize();let lw=vw;addEventListener('resize',()=>{const t=T;resize();if(vw!==lw){lw=vw;scrollTo(0,t*vh)}});new ResizeObserver(measure).observe($('#stage'));D.fonts&&D.fonts.ready.then(()=>{measure();LAYERS.forEach(l=>l.dirty=true)});
 $$('[data-go]').forEach(a=>a.onclick=e=>{e.preventDefault();goTo(+a.dataset.go);if(a.dataset.focus)setTimeout(()=>$('.ask input').focus({preventScroll:true}),1200)});
 $$('.ask').forEach(f=>f.onsubmit=e=>{e.preventDefault();$('#msg').textContent=$('input',f).value.includes('@')?'This is a design preview, so nothing was sent.':'Add your work email first.'});
 addEventListener('keydown',e=>{if(e.target.tagName!=='INPUT'&&!e.metaKey&&!e.ctrlKey&&'1234'.includes(e.key)){const a=$$('#pv a')[+e.key-1];a&&a.click()}});
 const m=/[?&]t=([\d.]+)/.exec(location.search);if(m){scrollTo(0,+m[1]*vh);sT.set(+m[1])}else sT.set(scrollY/vh);
 window.__v={go(t){scrollTo(0,t*vh);sT.set(t)},get T(){return T},get q(){return q},els};requestAnimationFrame(t=>{last=t;frame(t)})}
