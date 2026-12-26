/* HELLO: solid glass letters in a white room. A word is a distance field, so one word can melt into the next. */
const WORDS=['Hello','everyone','Anyone','Nora','Theo','Priya','quiet','Hello'],WL={any:2,nora:3,theo:4,priya:5},TW=1280,TH=480,UN=4/TW;let oC=[.9,-.1];
const GELS={all:[[.20,.72,1],[1,.42,.70],[1,.80,.25]],grey:[[.72,.80,.88],[.80,.84,.90],[.90,.93,.97]],any:[[.70,.78,.86],[.78,.82,.88],[.90,.93,.97]],nora:[[.10,.74,.98],[.25,.90,.68],[.72,.96,.45]],theo:[[1,.36,.42],[1,.62,.20],[1,.86,.30]],priya:[[.46,.38,1],[.90,.42,.98],[.38,.80,1]],healthy:[[.16,.80,.42],[.35,.92,.66],[.80,.97,.55]],warning:[[1,.62,.05],[1,.80,.22],[1,.92,.5]],red:[[1,.16,.18],[1,.36,.34],[1,.66,.45]]};
function edt(f,w,h){const n=Math.max(w,h),v=new Int32Array(n),z=new Float32Array(n+1),t=new Float32Array(n),o=new Float32Array(n);const run=(n,get,put)=>{for(let i=0;i<n;i++)t[i]=get(i);let k=0;v[0]=0;z[0]=-1e20;z[1]=1e20;for(let i=1;i<n;i++){let s;do{const r=v[k];s=(t[i]+i*i-t[r]-r*r)/(2*i-2*r)}while(s<=z[k]&&--k>-1);k++;v[k]=i;z[k]=s;z[k+1]=1e20}k=0;for(let i=0;i<n;i++){while(z[k+1]<i)k++;const r=v[k];put(i,(i-r)*(i-r)+t[r])}};
 for(let x=0;x<w;x++)run(h,y=>f[y*w+x],(y,q)=>{f[y*w+x]=q});for(let y=0;y<h;y++)run(w,x=>f[y*w+x],(x,q)=>{f[y*w+x]=q});return f}
function wordField(s){const c=D.createElement('canvas');c.width=TW;c.height=TH;const x=c.getContext('2d',{willReadFrequently:true}),F=z=>{x.font=`800 ${z}px -apple-system,BlinkMacSystemFont,"SF Pro Display",system-ui,"Helvetica Neue",sans-serif`;x.letterSpacing=z*.006+'px'};let z=372;F(z);const m=x.measureText(s).width;if(m>TW-90){z*=(TW-90)/m;F(z)}x.textAlign='center';x.fillText(s,TW/2,TH*.5+z*(/[yqP]/.test(s)&&s!=='Priya'?.20:.33));
 if(s==='Hello'){const w=x.measureText(s).width,o=x.measureText('o').width;oC=[(w/2-o/2)*UN,-(TH*.5+z*.33-z*.262-TH/2)*UN]}
 const a=x.getImageData(0,0,TW,TH).data,n=TW*TH,I=new Float32Array(n),O=new Float32Array(n);for(let i=0;i<n;i++){const v=a[i*4+3]/255;O[i]=v>=1?0:v<=0?1e20:Math.pow(Math.max(0,.5-v),2);I[i]=v<=0?0:v>=1?1e20:Math.pow(Math.max(0,v-.5),2)}edt(O,TW,TH);edt(I,TW,TH);
 let r=new Float32Array(n);for(let i=0;i<n;i++)r[i]=(Math.sqrt(O[i])-Math.sqrt(I[i]))*UN;const b=new Float32Array(n);for(let k=0;k<7;k++){for(let y=0;y<TH;y++)for(let X=0;X<TW;X++){const i=y*TW+X,l=X>1?i-2:i,R=X<TW-2?i+2:i;b[i]=(r[l]+r[X?i-1:i]*2+r[i]*3+r[X<TW-1?i+1:i]*2+r[R])/9}for(let y=0;y<TH;y++){const u=y?TW:0,uu=y>1?2*TW:0,d=y<TH-1?TW:0,dd=y<TH-2?2*TW:0;for(let X=0;X<TW;X++){const i=y*TW+X;r[i]=(b[i-uu]+b[i-u]*2+b[i]*3+b[i+d]*2+b[i+dd])/9}}}return r}
const FS_HELLO=RAY+`in vec2 vUv;out vec4 o;uniform sampler2DArray uW;uniform vec3 uAB,uA,uB,uC;uniform float uTm,uWall,uFade,uSag,uSat;uniform vec2 uPt;
const vec2 SZ=vec2(4.,1.5);const float RB=.082,WZ=-.95;
float lay(vec2 q,float l){return texture(uW,vec3(q.x/SZ.x+.5,.5-q.y/SZ.y,l)).r;}
float txt(vec2 q){vec2 h=SZ*.5-.02,a=abs(q)-h;float ou=length(max(a,0.));q=clamp(q,-h,h);float d=lay(q,uAB.x);if(uAB.z>.001){float k=uAB.z,m=4.*k*(1.-k);float lk=smoothstep(0.,1.,k*1.7-.35+.35*sin(q.x*2.1+1.2));d=mix(d,lay(q,uAB.y),lk)-.085*m;}return d+ou;}
float map(vec3 p){float m=4.*uAB.z*(1.-uAB.z);p.xy+=m*.07*vec2(sin(p.y*6.+uTm*2.1),cos(p.x*5.-uTm*1.7));p.y+=uSag*(.05*sin(p.x*3.1+.8)+.04*p.x);p.z-=.028*sin(p.x*2.2-uTm*.9);
 float d=txt(p.xy),H=.17+.10*m;vec2 v=vec2(d+RB,abs(p.z)-H+RB);return min(max(v.x,v.y),0.)+length(max(v,0.))-RB;}
vec3 nor(vec3 p,float e){vec2 k=vec2(1.,-1.);return normalize(k.xyy*map(p+k.xyy*e)+k.yyx*map(p+k.yyx*e)+k.yxy*map(p+k.yxy*e)+k.xxx*map(p+k.xxx*e));}
float sbx(vec3 d,vec3 L,vec2 s,float e){vec3 a=normalize(cross(vec3(0.,1.,0.),L)),b=cross(L,a);float k=dot(d,L);vec2 q=vec2(dot(d,a),dot(d,b))/max(k,.001);return smoothstep(s.x+e,s.x-e,abs(q.x))*smoothstep(s.y+e,s.y-e,abs(q.y))*step(0.,k);}
vec3 gel(vec2 q){float a=.5+.5*sin(q.x*1.05+q.y*1.6+.3+uTm*.16),b=.5+.5*sin(q.x*.9-q.y*2.2-1.1-uTm*.12);return mix(mix(uA,uB,a),uC,b*b*.85);}
vec3 room(vec3 d){float y=d.y*.5+.5;vec3 c=mix(vec3(.80,.85,.92),vec3(1.),smoothstep(.15,.75,y));c=mix(c,vec3(.10,.13,.20),.62*smoothstep(.72,.98,abs(d.x))*smoothstep(.75,.2,abs(d.y)));c+=sbx(d,normalize(vec3(-.55,.75,.6)),vec2(.42,.22),.05)*1.1+sbx(d,normalize(vec3(.8,.2,.62)),vec2(.10,.60),.05)*.7;return c;}
vec3 wall(vec2 q){float v=length(q*vec2(.10,.16)-vec2(-.04,.10));vec3 c=mix(vec3(.985,.99,1.),vec3(.895,.915,.945),smoothstep(.05,1.05,v));if(uWall<.01)return c;
 vec2 s=q-vec2(.34,-.40);float d=txt(s*.97);float a=smoothstep(.17,-.09,d)*uWall;vec3 g=gel(s);c*=mix(vec3(1.),mix(vec3(.80,.84,.90),g*.72+.30,uSat),a*.62);
 float r=txt(s*.97+vec2(.012,-.010)),b=txt(s*.97-vec2(.012,-.010));vec3 k=exp(-pow((vec3(r,d,b)+.088)/.026,vec3(2.)));c+=k*(.35+.5*g)*.42*uWall;return c;}
void main(){vec3 ro=uEye,rd=ray(vUv);vec3 bg=vec3(1.);{float t=(WZ-ro.z)/min(rd.z,-1e-3);if(ro.z>WZ&&t>0.)bg=wall((ro+rd*t).xy);}
 vec3 bx=vec3(2.02,.80,.36),iv=1./rd,n1=(-bx-ro)*iv,n2=(bx-ro)*iv,a=min(n1,n2),b=max(n1,n2);float t0=max(max(a.x,a.y),max(a.z,0.)),t1=min(b.x,min(b.y,b.z));vec3 c=bg;
 if(t0<t1){float t=t0,md=1e3,px=uLens.y*2./float(textureSize(uW,0).y)*.35,hit=0.;for(int i=0;i<56;i++){float d=map(ro+rd*t);md=min(md,d/max(t,.2));if(d<.0012){hit=1.;break;}t+=d*.92;if(t>t1)break;}
  float cv=hit>0.?1.:0.;if(cv>0.){vec3 p=ro+rd*t,n=nor(p,.009);float nv=max(dot(-rd,n),0.),F=.035+.92*pow(1.-nv,4.6);vec3 rf=room(reflect(rd,n)),r1=refract(rd,n,1./1.36),q=p-n*.012;float s=.01;for(int i=0;i<26;i++){float d=-map(q+r1*s);if(d<.0015&&i>1)break;s+=max(d,.007);}
   vec3 p2=q+r1*s,m=-nor(p2,.026),x=vec3(0.);for(int i=0;i<3;i++){float io=1.33+.045*float(i);vec3 r2=refract(r1,m,io);if(dot(r2,r2)<.01)r2=reflect(r1,m);vec3 e=room(r2);if(r2.z<-.02&&p2.z>WZ){vec2 w=(p2+r2*((WZ-p2.z)/r2.z)).xy;e=mix(e,wall(w),smoothstep(-.02,-.35,r2.z));}x[i]=e[i];}
   vec3 g=gel(p2.xy*1.15+r1.xy*2.4+m.xy*.55);float th=1.-exp(-s*2.6),ed=1.-nv;x*=mix(vec3(1.),g*1.04+.02,uSat*clamp(.30+th*.55+ed*.35,0.,.95));x+=g*.16*uSat*(1.-ed);
   c=mix(x,rf,F);c+=pow(max(dot(n,normalize(vec3(-.42,.72,.58))),0.),180.)*.9;c=mix(c,c*vec3(.80,.85,.93),smoothstep(.62,.98,ed)*.55);
   c=mix(c,bg,smoothstep(.35,.0,t)*.9);}
  else if(md<px*3.){c=mix(c,c*.86,1.-md/(px*3.));}}
 c=mix(c,vec3(.97,.975,.985),uFade);o=vec4(c,1.);}`;
let PH,wTex;const mk=new Spr(0,5.2,.82),gc=[...GELS.all.flat()].map(v=>new Spr(v,4.5)),sag=new Spr(0,5,.7);let A=0,B=0,who='nora',deal='theo',tgt=0,wantQ=[],PC={};
start({len:8,rest:[0,2.5,3.48,4.5,6.05,8],res:()=>1.5,
 pick(k,s){if(s.id==='who'){who=k;if(T<3.6||T>4.9)goTo(4.5)}else{deal=k;setDeal(k)}},
 init(){PH=prog(VSF,FS_HELLO);wTex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,wTex);gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.R16F,TW,TH,WORDS.length);WORDS.forEach((w,i)=>{const f=wordField(w);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,TW,TH,1,gl.RED,gl.FLOAT,f)});[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]].forEach(a=>gl.texParameteri(gl.TEXTURE_2D_ARRAY,...a))},
 layout(){const W=(u,f)=>Math.min(vw*u,vh*f),n=nar;const hero=n?vw*.285:W(.262,.44),big=n?vw*.245:W(.245,.42),top=n?vw*.185:W(.155,.27),q=n?vw*.16:W(.13,.26),e=n?vw*.23:W(.165,.28);
  const dist=u=>vh/(u*2*Math.tan(.3));PC={d:track([[0,dist(hero)],[.45,dist(hero*1.08)],[1.5,.05],[1.62,-.5]]),d2:track([[1.62,dist(big*.16)],[2.3,dist(big*(n?.92:.86))],[2.9,dist(big*(n?.92:.9))],[3.5,dist(big)],[4.15,dist(top)],[5,dist(top)],[5.8,dist(q)],[6.5,dist(q)],[7.4,dist(e)],[8,dist(e*1.03)]]),
   sx:track([[0,0],[1.62,0],[2.3,n?-.10:-.05],[3,0],[5.1,0],[5.8,n?0:-.42],[6.5,n?0:-.42],[7.3,0]]),sy:track([[0,n?.38:.30],[.5,n?.38:.30],[1.3,0],[1.62,0],[1.7,n?.2:.16],[3.5,n?.2:.16],[4.15,n?.52:.50],[5,n?.52:.50],[5.8,n?.50:.26],[6.5,n?.50:.26],[7.4,n?.56:.52]]),
   yaw:track([[0,-.34],[.5,.10],[1.2,0],[1.62,0],[2.3,.22],[2.9,-.05],[3.5,-.26],[4.2,.10],[5,-.12],[5.8,.30],[6.5,.12],[7.4,-.16],[8,.1]]),pit:track([[0,.10],[1.1,0],[1.62,0],[2.3,.12],[3.4,-.06],[4.2,.08],[5.8,.06],[8,.05]])}},
 frame(dt){const inPage=T>3.02&&T<5.22;setSite(T>3.55?who:'any');$('#who')._set(T>3.55?who:'any');
  tgt=T<1.62?0:T<3.02?1:T<5.25?WL[who]:T<6.72?6:7;
  if(Math.abs(mk.v-mk.t)<.004&&Math.abs(mk.d)<.02&&mk.t===1){A=B;mk.set(0)}
  if(tgt!==B){if(mk.v<.02||T<1.75&&T>1.4){if(T<1.75){A=B=tgt;mk.set(0)}else{B=tgt;mk.t=1}}else if(tgt===A){[A,B]=[B,A];mk.v=1-mk.v;mk.d=-mk.d;mk.t=1}else if(mk.v>.55){A=B;B=tgt;mk.v=1-mk.v>.5?0:0;mk.d=0;mk.t=1}}
  mk.step(dt);if(RM)mk.set(mk.t);const G=GELS[T<1.62?'all':T<3.02?'grey':T<5.25?who:T<6.72?PEOPLE[deal].d.st:'all'];G.flat().forEach((v,i)=>{gc[i].t=v;RM?gc[i].set(v):gc[i].step(dt)});sag.t=T>5.25&&T<6.72&&deal==='theo'?1:T>5.25&&T<6.72&&deal==='priya'?.4:0;sag.step(dt)},
 draw(){const thr=T<1.62,d=thr?PC.d(T):PC.d2(T),f=thr?ss(.45,1.35,T):0,y=PC.yaw(T)+(ptr.x*.16+Math.sin(time*.35)*.05)*(1-f),x=PC.pit(T)+(ptr.y*-.09+Math.sin(time*.28+1)*.02)*(1-f),dir=[Math.sin(y)*Math.cos(x),Math.sin(x),Math.cos(y)*Math.cos(x)],at=[oC[0]*f,oC[1]*f,0],eye=V.add(at,V.mul(dir,d)),c=camera(eye,V.sub(eye,dir),.6,PC.sx(T),PC.sy(T));
  scene.bind();gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);PH.use();camU(PH,c).t('uW',0,wTex,gl.TEXTURE_2D_ARRAY).f('uAB',A,B,cl(mk.v,0,1)).f('uTm',time).f('uWall',thr?1-ss(1,1.45,T):ss(1.75,2.2,T)).f('uFade',thr?ss(1.3,1.58,T):1-ss(1.64,2.1,T)).f('uSag',sag.v).f('uSat',T>1.62&&T<3.02?.45:1);
  ['uA','uB','uC'].forEach((n,i)=>PH.f(n,gc[i*3].v,gc[i*3+1].v,gc[i*3+2].v));tri();scene.resolve()}});
