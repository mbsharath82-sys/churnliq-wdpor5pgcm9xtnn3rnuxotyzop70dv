/* PRISM: real light. 1,800 rays are traced through the glass on every frame, each with its own colour and its own bend. */
MATS.regular={tint:[.07,.075,.09,.46],frost:15,bev:20,edge:.70,sh:.4,sat:1.5};MATS.page={tint:[.045,.05,.06,.66],frost:20,bev:14,edge:.7,sh:.5,sat:1.6};
const NR=1800,SEG=5,LX=9,LZ=4.5,LAM={theo:.10,priya:.30,nora:.55},HUE={any:'#ffffff',theo:'#ff6257',priya:'#ffb83d',nora:'#4be07a'},R3=Math.sqrt(3);
const SHAPE=`uniform float uK,uPhi;const float R3=1.7320508;
float tri(vec2 p,float r){p.x=abs(p.x)-r;p.y=p.y+r/R3;if(p.x+R3*p.y>0.)p=vec2(p.x-R3*p.y,-R3*p.x-p.y)*.5;p.x-=clamp(p.x,-2.*r,0.);return -length(p)*sign(p.y);}
float sh(vec2 p){float c=cos(uPhi),s=sin(uPhi);p=vec2(c*p.x+s*p.y,-s*p.x+c*p.y);vec2 b=abs(p)-vec2(.24,.74);float q=length(max(b,0.))+min(max(b.x,b.y),0.)-.10;float t=tri(vec2(p.x,-p.y)+vec2(0.,.06),.80)-.10;return mix(q,t,uK);}
vec2 gn(vec2 p){const float e=.002;return normalize(vec2(sh(p+vec2(e,0.))-sh(p-vec2(e,0.)),sh(p+vec2(0.,e))-sh(p-vec2(0.,e))));}
vec3 hue(float l){return vec3(smoothstep(.52,.24,l)+.42*smoothstep(.80,1.,l),smoothstep(.10,.36,l)*smoothstep(.80,.52,l),smoothstep(.50,.76,l))*vec3(2.370,2.326,2.703);}
`;
const VS_RAY=SHAPE+`uniform float uB,uW,uOf,uHw,uGain,uIso,uSelL,uSelK;uniform vec3 uTri;out vec3 vC;out float vS;
void main(){float i=float(gl_InstanceID),l=fract(i*.61803399+.137),f=(i+.5)/${NR}.-.5;int seg=gl_VertexID/6,c=gl_VertexID%6;vec2 q=vec2(c==0||c==2||c==3?0.:1.,c==0||c==1||c==4?-1.:1.);
 float n=1.34+.29*l;vec2 d=vec2(cos(uB),sin(uB)),nn=vec2(-d.y,d.x),p=-d*11.+nn*(f*uW+uOf),a=p,b=p;bool in_=false;bool done=false;
 for(int s=0;s<=seg;s++){a=p;if(done){b=p;break;}for(int k=0;k<54;k++){float h=in_?-sh(p):sh(p);if(h<.0007)break;p+=d*h;if(dot(p,p)>150.)break;}b=p;
  if(dot(p,p)>150.){done=true;continue;}vec2 m=gn(p);if(in_)m=-m;vec2 r=refract(d,m,in_?n:1./n);if(dot(r,r)<.01){d=reflect(d,m);}else{d=r;in_=!in_;}p+=d*.004-(dot(r,r)<.01?m*-.002:vec2(0.));}
 vec2 dir=b-a;float L=length(dir);if(L<1e-4){gl_Position=vec4(2.,2.,2.,1.);return;}dir/=L;vec2 x=mix(a,b,q.x)+vec2(-dir.y,dir.x)*q.y*uHw*2.4;
 float w=0.;for(int j=0;j<3;j++){float e=(l-uTri[j])/.030;w+=exp(-e*e)*(abs(uTri[j]-uSelL)<.01?uSelK:.55);}
 vC=hue(l)*uGain*mix(1.,seg==0?1.:w,uIso);vS=q.y*2.4;gl_Position=vec4(x.x/${LX}.,-x.y/${LZ},0.,1.);}`;
const FS_RAY=`in vec3 vC;in float vS;out vec4 o;void main(){o=vec4(vC*exp(-vS*vS),1.);}`;
const FS_SCN=RAY+SHAPE+`in vec2 vUv;out vec4 o;uniform sampler2D uLm;uniform float uTm,uUp,uHt;
vec2 lu(vec2 q){return vec2(q.x/${LX}.*.5+.5,.5-q.y/${LZ}*.5);}
vec3 lm(vec2 q,float l){vec2 u=lu(q);vec2 e=smoothstep(vec2(0.),vec2(.04),u)*smoothstep(vec2(0.),vec2(.04),1.-u);return textureLod(uLm,u,l).rgb*e.x*e.y;}
vec3 bic(vec2 q,float l){vec2 sz=vec2(textureSize(uLm,int(l))),u=lu(q)*sz-.5,i=floor(u),f=u-i,f2=f*f,f3=f2*f;vec2 w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w3=f3/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,h0=(i-.5+w1/g0+0.)/sz,h1=(i+1.5+w3/g1)/sz;vec2 e=smoothstep(vec2(0.),vec2(.07),lu(q))*smoothstep(vec2(0.),vec2(.07),1.-lu(q));
 return (g0.y*(g0.x*textureLod(uLm,vec2(h0.x,h0.y),l).rgb+g1.x*textureLod(uLm,vec2(h1.x,h0.y),l).rgb)+g1.y*(g0.x*textureLod(uLm,vec2(h0.x,h1.y),l).rgb+g1.x*textureLod(uLm,vec2(h1.x,h1.y),l).rgb))*e.x*e.y;}
vec3 tab(vec2 q){float r=length(q*vec2(.14,.22));vec3 c=lm(q,0.)+bic(q,3.)*.36+bic(q,5.)*.34+bic(q,6.)*.24+bic(q,7.)*.18;return c+mix(vec3(.030,.034,.044),vec3(.002),smoothstep(0.,1.15,r));}
float map(vec3 p){float h=uHt*.5,d=sh(p.xz);vec2 w=vec2(d+.045,abs(p.y-h)-h+.045);return min(max(w.x,w.y),0.)+length(max(w,0.))-.045;}
vec3 nor(vec3 p){const float e=.004;vec2 k=vec2(1.,-1.);return normalize(k.xyy*map(p+k.xyy*e)+k.yyx*map(p+k.yyx*e)+k.yxy*map(p+k.yxy*e)+k.xxx*map(p+k.xxx*e));}
float sbx(vec3 d,vec3 L,vec2 s,float e){vec3 a=normalize(cross(vec3(0.,1.,.01),L)),b=cross(L,a);float k=dot(d,L);vec2 q=vec2(dot(d,a),dot(d,b))/max(k,.001);return smoothstep(s.x+e,s.x-e,abs(q.x))*smoothstep(s.y+e,s.y-e,abs(q.y))*step(0.,k);}
vec3 env(vec3 d){return vec3(.020,.024,.032)*(1.+d.y)+vec3(.85,.92,1.)*(sbx(d,normalize(vec3(-.5,.72,-.6)),vec2(.70,.10),.05)*.9+sbx(d,normalize(vec3(.75,.55,.25)),vec2(.08,.55),.05)*.7+sbx(d,normalize(vec3(-.1,.9,.55)),vec2(.36,.05),.04)*.55);}
vec3 look(vec3 p,vec3 r){if(r.y<-.01){vec2 q=(p+r*(p.y/-r.y)).xz;return tab(q);}return env(r);}
void main(){vec3 ro=uEye,rd=ray(vUv);vec3 c;if(rd.y<-.001){vec2 q=(ro+rd*(ro.y/-rd.y)).xz;c=tab(q);float s=sh(q-vec2(.10,.05));c*=1.-.45*exp(-max(s,0.)*7.)*step(0.,sh(q))*.5;}else c=vec3(.002);
 vec3 bx=vec3(1.12,uHt*.5+.01,1.12),oc=ro-vec3(0.,uHt*.5,0.),iv=1./rd,n1=(-bx-oc)*iv,n2=(bx-oc)*iv,a=min(n1,n2),b=max(n1,n2);float t0=max(max(a.x,a.y),max(a.z,0.)),t1=min(b.x,min(b.y,b.z));
 if(t0<t1){float t=t0,hit=0.,md=1.;for(int i=0;i<50;i++){float d=map(ro+rd*t);md=min(md,d);if(d<.0009){hit=1.;break;}t+=d;if(t>t1)break;}
  if(hit>0.){vec3 p=ro+rd*t,n=nor(p);float nv=max(dot(-rd,n),0.),F=.04+.96*pow(1.-nv,5.);vec3 r1=refract(rd,n,1./1.45),q=p-n*.006,x=vec3(0.);float s=.004;for(int i=0;i<34;i++){float d=-map(q+r1*s);if(d<.0009&&i>1)break;s+=max(d,.004);}
   vec3 e=q+r1*s,m=-nor(e);if(e.y<.03){x=tab(e.xz)*1.02;}else for(int i=0;i<3;i++){vec3 r2=refract(r1,m,1.41+.05*float(i));if(dot(r2,r2)<.01){r2=reflect(r1,m);vec3 e2=e+r2*(max(e.y,.0)/max(-r2.y,.12));x[i]=(r2.y<-.02?tab(e2.xz):env(r2)*.6)[i];}else x[i]=look(e,r2)[i];}
   vec3 g=(lm(p.xz,4.)*.30+lm(e.xz,3.)*.22);x=x*exp(-s*vec3(.20,.12,.10))+g*.8;vec3 rf=env(reflect(rd,n));c=mix(x,rf,F)+rf*.22;
   float top=step(.9,n.y);c+=vec3(.75,.85,1.)*(.030+.03*top);float eg=smoothstep(.985,.75,abs(n.y))*smoothstep(.05,.35,abs(n.y));c+=vec3(.8,.9,1.)*eg*(.14+.5*pow(max(dot(n,normalize(vec3(-.5,.7,-.5))),0.),3.));}
  else c+=vec3(.5,.6,.7)*exp(-md*160.)*.12;}
 c*=uUp;c=1.-exp(-c*1.35);c=pow(c,vec3(.90));o=vec4(c,1.);}`;
let PR,PS,lmT,evao,tr={},who='nora',deal='theo',cam,tgtP=[2,1],sol={};const K_=new Spr(1,3.6,.72),Phi=new Spr(0,3.4,.70),Be=new Spr(-.32,3.4,.9),Wd=new Spr(.09,4),Iso=new Spr(0,4),SelL=new Spr(.1,5),SelK=new Spr(1,4),B0=-.33,OFF=-.27,Off=new Spr(OFF,4);
/* the same optics in JS, to work out how far to turn the glass so a given colour lands on the page */
const tri2=(x,y,r)=>{x=Math.abs(x)-r;y+=r/R3;if(x+R3*y>0)[x,y]=[(x-R3*y)/2,(-R3*x-y)/2];x-=cl(x,-2*r,0);return-Math.hypot(x,y)*Math.sign(y)},shT=(x,z,f)=>{const c=Math.cos(f),s=Math.sin(f),X=c*x+s*z,Z=-s*x+c*z;return tri2(X,-Z+.06,.8)-.1};
function exit(l,f,be){const n=1.34+.29*l;let d=[Math.cos(be),Math.sin(be)],p=[-d[0]*9-d[1]*OFF,-d[1]*9+d[0]*OFF],ins=false,turns=0;for(let s=0;s<5;s++){for(let k=0;k<90;k++){const h=(ins?-1:1)*shT(p[0],p[1],f);if(h<.0007)break;p=[p[0]+d[0]*h,p[1]+d[1]*h];if(p[0]**2+p[1]**2>90)return s>1?{p:last_,d,tir:turns}:null}const e=.002;let m=V.norm([shT(p[0]+e,p[1],f)-shT(p[0]-e,p[1],f),shT(p[0],p[1]+e,f)-shT(p[0],p[1]-e,f)]);if(ins)m=[-m[0],-m[1]];const eta=ins?n:1/n,c=-V.dot(d,m),k=1-eta*eta*(1-c*c);var last_=p;if(k<0){d=[d[0]+2*c*m[0],d[1]+2*c*m[1]];turns++}else{d=[eta*d[0]+(eta*c-Math.sqrt(k))*m[0],eta*d[1]+(eta*c-Math.sqrt(k))*m[1]];ins=!ins}p=[p[0]+d[0]*.004,p[1]+d[1]*.004]}return null}
const errTo=(l,f,be,t)=>{const r=exit(l,f,be);if(!r||r.tir||r.d[0]<.6||r.d[1]<-.12)return null;return(t[0]-r.p[0])*r.d[1]-(t[1]-r.p[1])*r.d[0]};
function solve(l,be,t){let best=null;for(let f=-.75;f<.75;f+=.02){const a=errTo(l,f,be,t),b=errTo(l,f+.02,be,t);if(a===null||b===null||a*b>0||Math.abs(a-b)>.6)continue;let lo=f,hi=f+.02,A=a;for(let i=0;i<18;i++){const m=(lo+hi)/2,e=errTo(l,m,be,t);if(e===null)break;if(e*A<=0)hi=m;else{lo=m;A=e}}if(best===null||Math.abs(lo)<Math.abs(best))best=lo}return best}
const camAt=t=>{const y=tr.w(t),p=tr.p(t),d=tr.d(t),at=[tr.x(t),0,tr.z(t)];return camera(V.add(at,[Math.sin(y)*Math.cos(p)*d,Math.sin(p)*d,Math.cos(y)*Math.cos(p)*d]),at,.62,tr.sx(t),tr.sy(t),.1,60)};
const onTable=(c,X,Y)=>{const n=[X/vw*2-1,1-Y/vh*2],d=V.norm(V.add(c.F,V.add(V.mul(c.R,(n[0]-c.lens[2])*c.lens[0]),V.mul(c.U,(n[1]-c.lens[3])*c.lens[1])))),t=c.eye[1]/-d[1];return[c.eye[0]+d[0]*t,c.eye[2]+d[2]*t]};
start({len:8,rest:[0,1.6,2.75,4.05,5.95,8],res:()=>1.4,
 pick(k,s){if(s.id==='who'){who=k;if(T<3.4||T>4.55)goTo(4.05)}else{deal=k;setDeal(k)}},
 init(){els.forEach(e=>e.m={...MATS[e.el.dataset.m||'regular']});$('#end')._e.m.tint=[.05,.055,.07,.70];lightDir=[-.55,-.83];gl.getExtension('EXT_color_buffer_float');gl.getExtension('OES_texture_float_linear');PR=prog(VS_RAY,FS_RAY);PS=prog(VSF,FS_SCN);lmT=new Target({hdr:1});lmT.size(3072,1536);evao=gl.createVertexArray()},
 layout(){const n=nar;/* time, look-at x and z, distance, yaw, pitch, screen shift */
  const k=[[0,0,0,n?9.6:6.7,-.30,.70,n?.0:.18,n?-.22:-.12],[.5,0,0,n?9.4:6.5,-.20,.74,n?0:.18,n?-.22:-.12],[1.5,0,0,n?9.0:5.4,.16,.66,n?0:.12,n?-.10:-.20],[2.1,0,0,n?9.4:5.8,.10,.80,n?-.1:.02,n?-.08:-.16],[2.8,0,0,n?10:7.0,0,.98,n?-.25:-.12,n?.02:-.30],[3.7,0,0,n?13:9.4,-.08,1.0,n?-.36:-.58,n?.31:-.22],[4.4,0,0,n?13:9.2,.04,1.02,n?-.36:-.58,n?.31:-.22],[5.4,0,0,n?13:7.0,.12,1.06,n?-.3:.08,n?.40:-.06],[6.4,0,0,n?13:6.8,.02,1.08,n?-.3:.08,n?.40:-.06],[7.4,0,0,n?12:7.6,-.10,.92,0,n?.3:0],[8,0,0,n?12:7.8,-.16,.92,0,n?.3:0]];
  'x z d w p sx sy'.split(' ').forEach((nm,i)=>tr[nm]=track(k.map(r=>[r[0],r[i+1]])));
  const s=$('#site'),c=camAt(4.05),X=n?vw*.72:s.offsetLeft+30,Y=n?s.offsetTop+20:s.offsetTop+s.offsetHeight*.52;tgtP=onTable(c,X,Y);sol.b=B0;search:for(let j=0;j<46;j++){const b=B0+(j%2?-1:1)*Math.ceil(j/2)*.025,s={};for(const p of['nora','priya','theo']){const f=solve(LAM[p],b,tgtP);if(f===null||Math.abs(f)>.62)continue search;s[p]=f}Object.assign(sol,s);sol.b=b;break}sol.any=0;sol.be=Math.atan2(tgtP[1],tgtP[0])},
 frame(dt){const want=T>3.25&&T<4.95?who:T>=4.95?who:'any';setSite(T>3.25?want:'any');$('#who')._set(T>3.25?want:'any');$('#site').style.setProperty('--site',HUE[T>3.25?want:'any']);
  const pg=T>3.2&&T<4.85,slab=T>.95&&T<2.05||pg&&who==='any'||T>6.85,sc=T>=4.85&&T<6.85;
  K_.t=slab?0:1;Phi.t=slab?(pg?sol.be-0:pg?0:B0*(T>6.85?0:1)):pg?(sol[who]??0):sc?.04+Math.sin(time*.2)*.02:T<.95?mix(-.10,.12,ss(0,.9,T))+Math.sin(time*.35)*.035+ptr.x*.14:ptr.x*.10+.02;
  Be.t=pg&&who==='any'?sol.be:T>6.85?0:pg?sol.b:B0;Wd.t=T>6.85?.34:slab?.16:.085;Iso.t=sc?.93:pg&&who!=='any'?.62:T>2.2&&T<3.2?.45:0;SelL.t=LAM[sc?deal:who==='any'?'nora':who];SelK.t=sc?2.6:pg?1.7:.55;
  Off.t=slab?0:OFF;[K_,Phi,Be,Wd,Iso,SelK,Off].forEach(s=>RM?s.set(s.t):s.step(dt));SelL.set(SelL.t);
  cam=(()=>{const c=camAt(T);return c})();if(!RM){const y=tr.w(T)+ptr.x*.04+Math.sin(time*.17)*.012,p=cl(tr.p(T)-ptr.y*.03,.3,1.5),d=tr.d(T);cam=camera([Math.sin(y)*Math.cos(p)*d,Math.sin(p)*d,Math.cos(y)*Math.cos(p)*d],[0,0,0],.62,tr.sx(T),tr.sy(T),.1,60)}
  if(T>2.2&&T<3.25)for(const p of WHO){const r=exit(LAM[p],Phi.v,Be.v),e=$('#r-'+p)._e;if(r&&K_.v>.97){const s=(nar?1.5:2.25)+(p==='priya'?.22:0),q=cam.at([r.p[0]+r.d[0]*s,.02,r.p[1]+r.d[1]*s]);e.ox=q[0];e.oy=q[1];e.k=1}else if(e.ox===0)e.k=0}},
 draw(){const w=Math.max(Wd.v,.02),hw=.0115,g=6.2*.10/(NR*hw*1.77)*Math.pow(w/.085,.55);lmT.bind();gl.disable(gl.DEPTH_TEST);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
  const S=P=>P.use().f('uK',cl(K_.v,-.03,1.04)).f('uPhi',Phi.v);S(PR).f('uB',Be.v).f('uW',w).f('uHw',hw).f('uOf',Off.v).f('uGain',g*(1+.03*Math.sin(time*1.3))).f('uIso',cl(Iso.v)).f('uSelL',SelL.v).f('uSelK',SelK.v).f('uTri',LAM.theo,LAM.priya,LAM.nora);gl.bindVertexArray(evao);gl.drawArraysInstanced(gl.TRIANGLES,0,SEG*6,NR);gl.disable(gl.BLEND);lmT.resolve();
  scene.bind();camU(S(PS),cam).t('uLm',0,lmT.tex).f('uTm',time).f('uUp',ss(0,1.2,time+(RM?9:0))).f('uHt',.62);tri();scene.resolve()}});
