/* LINK: two links of solid glass, ray traced. They hook, melt into one frame, and pull thin when a deal is under strain. */
MATS.regular={tint:[.20,.21,.24,.42],frost:14,bev:20,edge:.7,sh:.4,sat:1.2};
const FS_LINK=`in vec2 vUv;out vec4 o;uniform sampler2D uA,uB;uniform vec2 uCss;uniform float uS,uTm,uAa,uBa,uK,uW,uMask,uMy,uGo,uHy,uIg;uniform vec3 uC[2],uM[6],uG[2],uThA,uThB,uTint;uniform vec2 uTh;uniform vec3 uGl;
float smn(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*h*k/6.;}
float lk(vec3 p,int i){p-=uC[i];p=vec3(dot(p,uM[i*3]),dot(p,uM[i*3+1]),dot(p,uM[i*3+2]));vec3 g=uG[i];if(g.x>.004){float u=abs(p.x/g.x),v=u*u*u;p.x-=p.x/pow(1.+v*v,1./6.);}p.y-=clamp(p.y,-uHy,uHy);return length(vec2(length(p.xy)-g.y,p.z))-g.z;}
float map(vec3 p){float d=smn(lk(p,0),lk(p,1),uK);if(uTh.x>.001){vec3 a=p-uThA,b=uThB-uThA;float h=clamp(dot(a,b)/dot(b,b),0.,1.),m=abs(2.*h-1.);d=smn(d,length(a-b*h)-mix(uTh.y,uTh.x,m*m*m),.10);}
 return d+uW*(sin(p.x*7.+uTm*3.)*sin(p.y*8.-uTm*2.4)*sin(p.z*7.+uTm*2.));}
vec3 nrm(vec3 p){const vec2 e=vec2(1.,-1.)*.0014;return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
float box(vec2 p,vec2 b,float s){vec2 q=abs(p)-b;return smoothstep(s,-s,max(q.x,q.y));}
/* a dark studio with three soft lights */
vec3 env(vec3 d){vec3 c=mix(vec3(.018,.020,.026),vec3(.085,.092,.110),smoothstep(-.6,.9,d.y));float y=max(d.y,.05);vec2 t=d.xz/y;if(d.y>0.)c+=vec3(1.,1.02,1.06)*box(t-vec2(-.15,.35),vec2(.80,.30),.06)*4.2;
 vec2 l=vec2(d.y,d.z)/max(-d.x,.05);if(d.x<0.)c+=vec3(.80,.90,1.05)*box(l-vec2(.05,.55),vec2(.95,.13),.05)*3.0;vec2 r=vec2(d.y,d.z)/max(d.x,.05);if(d.x>0.)c+=vec3(1.)*box(r-vec2(-.1,.15),vec2(1.1,.08),.04)*2.6;if(d.z<0.){float s=length(d.xy);c+=mix(vec3(.55,.66,.90),vec3(1.05,1.03,1.),smoothstep(-.5,.6,d.y+d.x*.4))*smoothstep(.40,.50,s)*smoothstep(.86,.62,s)*(.42+.58*smoothstep(-.7,.7,d.y-d.x*.35))*1.25;}c+=vec3(.6,.65,.75)*smoothstep(-.55,-1.,d.y)*.45;return c;}
vec3 back(vec2 P){vec2 q=P*uS/uCss;vec3 c=mix(vec3(.062,.066,.078),vec3(.030,.032,.039),smoothstep(0.,.85,length(q*vec2(.9,1.1))));float g=length((P-uGl.xy)/vec2(1.25,1.));c+=vec3(.215,.235,.280)*exp(-g*g*2.3)*uGl.z;return c;}
float ink(vec2 P,float lod){vec2 p=vec2(P.x,-P.y)*uS/uCss+.5;float m=smoothstep(.012,-.012,abs(P.y-uMy)-uMask);return clamp(textureLod(uA,p,lod).r*uAa*m+textureLod(uB,p,lod).r*uBa,0.,1.);}
vec3 spec(float s){return clamp(1.-abs(vec3(s)-vec3(.17,.5,.83))*vec3(2.7,2.9,2.7),0.,1.);}
void main(){vec2 P=(vUv-.5)*uCss/uS;const float E=6.,Z=1.1;vec3 ro=vec3(0.,0.,E),rd=normalize(vec3(P,-E));float px=1.2/uS;
 vec3 bg=mix(back(P),vec3(.955,.96,.975),ink(P,0.));vec3 col=vec3(0.),thr=vec3(1.);float cov=1.;vec3 r=rd,p=ro;bool hit=false;float t=E-2.2,tm=t,dm=1e3;
 /* skip the empty parts of the page */
 bool near=false;for(int i=0;i<2;i++){vec3 w=uC[i]-ro;float b=dot(w,rd);if(length(w-rd*b)<uG[i].x+uG[i].y+uG[i].z+uHy+.12)near=true;}if(uTh.x>.001){vec3 w=(uThA+uThB)*.5-ro;float b=dot(w,rd);if(length(w-rd*b)<length(uThA-uThB)*.5+.1)near=true;}
 vec2 Q=P;float slant=0.;
 if(near){for(int i=0;i<64;i++){float d=map(ro+rd*t);if(d<dm){dm=d;tm=t;}if(d<.0007)break;t+=d*.96;if(t>E+2.4)break;}
  if(dm<px){hit=true;cov=clamp(1.-(dm-.0007)/px,0.,1.);p=ro+rd*tm;
   for(int k=0;k<4;k++){vec3 n=nrm(p);float c=clamp(-dot(r,n),0.,1.);float F=.065+.93*pow(1.-c,4.);col+=thr*F*env(reflect(r,n));thr*=1.-F;vec3 e=refract(r,n,1./1.46);if(dot(e,e)<.1)e=r;
    p-=n*.004;r=e;bool out_=false;for(int b=0;b<3;b++){float s=0.;for(int i=0;i<30;i++){float d=-map(p+r*s);if(d<.0006&&i>0)break;s+=max(d,.0012);if(s>3.)break;}p+=r*s;thr*=exp(-uTint*s*3.2);vec3 m=-nrm(p);vec3 x=refract(r,m,1.46);if(dot(x,x)>.1){float c2=clamp(-dot(x,-m),0.,1.);r=x;p-=m*.004;out_=true;break;}r=reflect(r,m);p+=m*.004;}
    if(!out_)break;float s=.004;bool h2=false;if(k<3){for(int i=0;i<34;i++){float d=map(p+r*s);if(d<.0009){h2=true;break;}s+=max(d,.002);if(s>4.5)break;}}if(!h2)break;p+=r*s;}
   if(r.z<-.02){float s=(p.z+Z)/-r.z;vec3 h=p+r*max(s,0.);Q=h.xy*E/(E+Z);}slant=smoothstep(-.935,-.80,r.z);}}
 float lod=clamp(log2(max(length(dFdx(Q)),length(dFdy(Q)))*uS*1.4),0.,6.);
 if(hit){vec3 x=vec3(0.),w=vec3(0.);vec2 D=Q-P;for(int i=0;i<9;i++){float q=(float(i)+.5)/9.;vec3 s=spec(q);vec2 u=P+D*(1.+(q-.5)*.20);float f=1.-smoothstep(.9,1.4,max(abs(u.x)*uS/uCss.x,abs(u.y)*uS/uCss.y)*2.);x+=(mix(back(u),vec3(.98),ink(u,lod)*f*uIg))*s;w+=s;}x/=w;
  x=mix(x,env(r),slant);col+=thr*x;col+=thr*.010;col=mix(bg,col,cov);}else col=bg;
 col=col/(1.+max(max(col.r,max(col.g,col.b))-.9,0.)*.55);o=vec4(mix(vec3(.043,.047,.059),col,uGo),1.);}`;
let PK,lh,l1,l2,lp,ls,le,who='nora',deal='theo',S=450,tA=[],tB=[],cur={},turn=0,flip=null,pend=null,lastT=0,vel=0;const W=new Spr(0,5,.45),St={sep:new Spr(0,3.2,.55),th:new Spr(0,4),r:new Spr(1,3.4,.7)},tint=[0,0,0].map(()=>new Spr(0,3)),TI={healthy:[1.0,.10,.55],warning:[.05,.42,1.3],red:[.04,.95,.90],none:[.05,.03,.01]};
const axes=(x,y,z)=>{const cx=Math.cos(x),sx=Math.sin(x),cy=Math.cos(y),sy=Math.sin(y),cz=Math.cos(z),sz=Math.sin(z);return[cz*cy,sz*cy,-sy,cz*sy*sx-sz*cx,sz*sy*sx+cz*cx,cy*sx,cz*sy*cx+sz*sx,sz*sy*cx-cz*sx,cy*cx]};
start({len:8,rest:[0,1.55,2.85,4.3,6.05,8],res:()=>2,
 pick(k,s){if(s.id==='who'){who=k;pend=k;if(RM){setSite(k);pend=null}else if(!flip)flip={u:0,done:false};if(T<3.8||T>4.75)goTo(4.3)}else{deal=k;setDeal(k);W.d+=RM?0:.10}},
 init(){lh=layer('#h1');l1=layer('#t1');l2=layer('#t2');lp=layer('#pg');ls=layer('#sc');le=layer('#end');LAYERS.forEach(l=>l.now=1);PK=prog(VSF,FS_LINK);setSite('nora')},
 layout(){const n=nar;S=n?vw*.5:vh*.5;const r=$('#h1').getBoundingClientRect();$('#cta').style.cssText+=`;left:${r.left}px;top:${r.bottom+28}px`;const c=$('#cta')._e;if(c){c.x=r.left;c.y=r.bottom+28}
  const fr=(s,px,py)=>{const b=$(s).getBoundingClientRect(),hh=(b.height/2+py)/S,hw=Math.max((b.width/2+px)/S,hh);return[(b.left+b.width/2-vw/2)/S,-(b.top+b.height/2-vh/2)/S,hw-hh,hh]};
  const a=fr('#t1',n?30:70,n?74:72),p=fr('#pg',n?26:70,n?62:64),e=fr('#ask',n?0:10,n?12:14);if(n){const m=(vw/2-13)/S-.10;[a,p].forEach(q=>{const H=q[3];q[3]=.30;q[2]=m-.30;q[4]=Math.max(H-.30,0)})}
  cur={a,p,e};const hx=n?.0:vw/vh*.50,hy=n?.98:.02,sc=n?1.05:1,cx=n?0:.0,cy=n?.42:.24,k=n?.70:1;
  const K=(...v)=>track(v);const ts=[0,1.05,1.95,2.62,3.05,3.75,4.75,5.35,6.55,7.3,8];const T_=(...v)=>track(ts.map((t,i)=>[t,v[i]]));
  const f=n?.62:.60;                                                             // one link's half length
  tA={x:T_(hx,a[0],a[0],-.53*k,-.53*k,p[0],p[0],0,0,e[0],e[0]),y:T_(hy,a[1],a[1],cy,cy,p[1],p[1],0,0,e[1],e[1]),z:T_(0,0,0,0,0,0,0,0,0,0,0),
   rx:T_(.42,0,0,.18,.26,0,0,.35,.55,0,0),ry:T_(-.62,0,0,-.22,-.16,0,0,-.45,-.30,0,0),rz:T_(.62,0,0,.05,.07,0,0,0,0,0,0),
   le:T_(.26*sc,a[2],a[2],.28*k,.28*k,p[2],p[2],.12*k,.12*k,e[2],e[2]),r1:T_(.36*sc,a[3],a[3],.33*k,.33*k,p[3],p[3],.21*k,.21*k,e[3],e[3]),r2:T_(.135*sc,n?.070:.085,n?.070:.085,.112*k,.112*k,n?.060:.070,n?.060:.070,.080*k,.080*k,n?.026:.030,n?.026:.030)};
  tB={x:T_(hx+3,3.4,2.7,.53*k,.53*k,p[0],p[0],0,0,e[0],e[0]),y:T_(hy,a[1]+.2,cy,cy,cy,p[1],p[1],0,0,e[1],e[1]),
   rx:T_(2.2,2.6,2.4,1.36,1.24,0,0,1.92,2.12,0,0),ry:T_(0,.5,.3,-.22,-.16,0,0,-.45,-.30,0,0),rz:T_(0,.4,.3,.05,.07,0,0,0,0,0,0),
   le:T_(.28*k,.28*k,.28*k,.28*k,.28*k,p[2],p[2],.12*k,.12*k,e[2],e[2]),r1:T_(.33*k,.33*k,.33*k,.33*k,.33*k,p[3],p[3],.21*k,.21*k,e[3],e[3]),r2:T_(.112*k,.112*k,.112*k,.112*k,.112*k,.05,.05,.080*k,.080*k,.015,.015)};
  tA.k=track([[0,.02],[2.0,.02],[2.35,.30],[2.62,.05],[3.05,.03],[3.4,.34],[3.75,.06],[4.75,.06],[5.05,.34],[5.4,.03],[6.55,.03],[6.95,.34],[7.3,.03],[8,.03]]);
  tA.hy=T_(0,a[4]||0,a[4]||0,0,0,p[4]||0,p[4]||0,0,0,0,0);tA.ig=T_(1,.22,.22,1,1,.22,.22,.6,.6,.2,.2);tA.gx=T_(hx,0,0,0,0,0,0,n?0:.95,n?0:.95,0,0);tA.gy=T_(hy,0,0,cy,cy,p[1],p[1],n?.95:0,n?.95:0,-.2,-.2);tA.gz=T_(1,.42,.42,.85,.85,.38,.38,.75,.75,.45,.45)},
 frame(dt){vel=mix(vel,(T-lastT)/Math.max(dt,.004),.18);lastT=T;W.t=cl(Math.abs(vel)*.012,0,.022);RM?W.set(0):W.step(dt);if(!RM)turn+=dt;const sc=T>4.9&&T<6.9;
  if(flip){flip.u=Math.min(1,flip.u+dt/1.35);if(!flip.done&&flip.u>=.5){flip.done=true;setSite(pend);pend=null}if(flip.u>=1){flip=null;if(pend!==null)flip={u:0,done:false}}}
  const st=PEOPLE[deal].d.st;St.sep.t={healthy:0,warning:.14,red:.34}[st];St.th.t=st==='red'?1:0;St.r.t={healthy:1.08,warning:.70,red:.80}[st];St.th.w=st==='red'?7:14;Object.values(St).forEach(s=>RM?s.set(s.t):s.step(dt));tint.forEach((s,i)=>{s.t=TI[sc?st:'none'][i];RM?s.set(s.t):s.step(dt)})},
 draw(){const g=k=>tA[k](T),h=k=>tB[k](T),n=nar,k=n?.70:1;let sway=RM?0:1,A=[g('x'),g('y'),0],B=[h('x'),h('y'),0];const hero=1-ss(.2,1.05,T),sco=Math.min(ss(4.75,5.35,T),1-ss(6.55,7.3,T)),mid=Math.min(ss(2,2.6,T),1-ss(3.05,3.7,T));
  let a=[g('rx')+sway*Math.sin(turn*.5)*.10*hero+sway*(Math.sin(turn*.6)*.05+ptr.y*.07)*(1-.0),g('ry')+sway*(turn*.16*0+Math.sin(turn*.37)*.16)*hero+sway*(Math.cos(turn*.5)*.05+ptr.x*.10)*(hero+mid+sco+.35),g('rz')+hero*(T*1.5+Math.sin(turn*.3)*.08*sway)],b=[h('rx')+sway*Math.sin(turn*.6)*.05,h('ry')+(a[1]-g('ry')),h('rz')];
  let ga=[g('le'),g('r1'),g('r2')],gb=[h('le'),h('r1'),h('r2')],th=[0,0],pa=[0,0,0],pb=[0,0,0];
  if(sco>0){const cx=n?0:.86,cy=n?1.06:-.07,ang=n?.16:1.12,ux=Math.cos(ang),uy=Math.sin(ang),s=St.sep.v,le=ga[0]+s*.10*sco,half=le+ga[1],rr=ga[2]*mix(1,St.r.v,sco),sp=(half-rr*.55-.02)+s*(St.th.v>.02?1:.12)*.85,sx=ux*sp*sco,sy=uy*sp*sco;A=[A[0]+cx*sco-sx,A[1]+cy*sco-sy,0];B=[B[0]+cx*sco+sx,B[1]+cy*sco+sy,0];
   if(n)[A,B].forEach(v=>v[1]+=0);a[2]+=ang*sco;b[2]+=ang*sco;ga=[le,ga[1],rr];gb=[mix(gb[0],le,sco),gb[1],mix(gb[2],rr,sco)];const v=cl(St.th.v)*sco;if(v>.02){th=[.055*v,.0085*v];const e=half-.01;pa=[A[0]+ux*e,A[1]+uy*e,0];pb=[B[0]-ux*e,B[1]-uy*e,0]}}
  let mask=9;if(flip){const u=flip.u,s=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;a[0]+=s*pi;b[0]+=s*pi;mask=Math.abs(Math.cos(s*pi))*(ga[1]+g('hy'))}
  const act=[[lh,'#h1'],[l1,'#t1'],[l2,'#t2'],[lp,'#pg'],[ls,'#sc'],[le,'#end']].map(([l,s])=>[l,tx(s)]).filter(x=>x[1]>.003).sort((x,y)=>y[1]-x[1]),X=act[0]||[lh,0];
  scene.bind();gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);PK.use().t('uA',0,X[0].tex).t('uB',1,X[0].tex).f('uAa',X[1]).f('uBa',0).f('uCss',vw,vh).f('uS',S).f('uTm',time).f('uK',Math.max(g('k')*(n?.7:1),.004)).f('uW',W.v).f('uMask',mask).f('uHy',Math.max(g('hy'),0)).f('uIg',g('ig')).f('uMy',cur.p[1]).v('uC',3,[...A,...B]).v('uM',3,[...axes(...a),...axes(...b)]).v('uG',3,[...ga,...gb]).f('uThA',...pa).f('uThB',...pb).f('uTh',...th).f('uTint',...tint.map(s=>Math.max(s.v,0))).f('uGl',g('gx'),g('gy'),g('gz')).f('uGo',ss(0,1.2,time+(RM?9:0)));tri();scene.resolve()}});
