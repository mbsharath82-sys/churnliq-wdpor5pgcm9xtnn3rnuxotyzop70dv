/* LENS: one ball of clear glass rolls along one line of type. Inside the glass, the words are different. */
MATS.regular={tint:[1,1,1,.42],frost:12,bev:20,edge:1,sh:.15,sat:1.3};SHC=[.05,.06,.09];
const NB=9;
const FS_LENS=`in vec2 vUv;out vec4 o;uniform sampler2D uA,uB;uniform vec2 uCss;uniform vec4 uQ,uD[${NB}];uniform float uAa,uBa,uTm,uR,uBe,uK,uWo,uMg,uShx,uIn,uTn,uGo,uDim,uBd,uRf;uniform vec3 uTint;
float smn(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*h*k/6.;}
float bx(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float sdf(vec2 p){vec2 v=p-uQ.xy;float a=atan(v.y,v.x);float d=uQ.z<1.?1e4:bx(v,uQ.zw,uR)+uWo*(sin(a*2.+uTm*2.1)*.6+sin(a*3.-uTm*2.7)*.5+sin(a*5.+uTm*1.7)*.22);for(int i=0;i<${NB};i++)if(uD[i].z>.5){vec2 w=p-uD[i].xy;w.y/=uD[i].w;d=smn(d,length(w)-uD[i].z,uK);}return d;}
vec3 spec(float s){return clamp(1.-abs(vec3(s)-vec3(.17,.5,.83))*vec3(2.7,2.9,2.7),0.,1.);}
vec3 wall(vec2 p){vec2 q=p/uCss;return mix(vec3(.955,.957,.965),vec3(.835,.842,.862),smoothstep(.0,1.15,length((q-vec2(.42,.18))*vec2(.72,.95))));}
float tex(sampler2D s,vec2 p,float l){return textureLod(s,p/uCss,l).r;}
/* a bright room: white ceiling panels, a dark floor line, a window on the left */
vec3 env(vec3 d){float y=-d.y;vec3 c=mix(vec3(.30,.32,.37),vec3(.93,.94,.97),smoothstep(-.75,.35,y));c*=mix(1.,.42,exp(-pow((y+.12)/.10,2.)));vec2 t=d.xz/max(y,.06);if(y>0.)c+=vec3(1.)*smoothstep(.08,-.08,max(abs(t.x+.1)-.75,abs(t.y-.45)-.30))*.9;return c;}
void main(){vec2 p=vec2(vUv.x,1.-vUv.y)*uCss;float d=sdf(p);const float E=1.;vec2 g=vec2(sdf(p+vec2(E,0.))-sdf(p-vec2(E,0.)),sdf(p+vec2(0.,E))-sdf(p-vec2(0.,E)))/(2.*E);float gm=length(g);g/=max(gm,1e-4);d/=clamp(gm,.6,1.6);
 vec3 INK=vec3(.062,.066,.078);vec3 c=wall(p);
 /* the shadow, with the light the glass focuses into it */
 vec2 so=vec2(.16,.34)*uBe;float ds=sdf(p-so),w=uBe*.55+16.;float sh=smoothstep(w,-w*.8,ds);float fo=smoothstep(-.35*uBe,-.98*uBe,ds);c*=1.-sh*.26*(1.-fo*.9);c+=vec3(1.,.99,.97)*fo*.13+uTint*uTn*(sh*.10+fo*.12);
 float a=tex(uA,p-vec2(uShx,0.),0.)*uAa*(1.-uDim);c=mix(c,INK,a);
 float cov=smoothstep(.65,-.65,d);
 if(cov>0.){float e=1.-clamp(-d/uBe,0.,1.),z=sqrt(max(1.-e*e,0.));float f=uMg*e*(1.-e*.3)+uBd*(1.-sqrt(max(1.-pow(e,4.6),0.)));vec3 x=vec3(0.),ws=vec3(0.);float lod=e*e*e*2.4;
  for(int i=0;i<14;i++){float q=(float(i)+.5)/14.,k=1.+(q-.5)*(.10+.50*e*e);vec3 s=spec(q);vec2 u=p-g*uBe*f*k;vec3 b=wall(u)*1.02;b=mix(b,INK,clamp(tex(uB,u-vec2(uShx,0.),lod)*uBa,0.,1.));x+=b*s;ws+=s;}x/=ws;
  x*=mix(vec3(1.),uTint,uTn*(.40+.60*e*e));x*=1.-.50*smoothstep(.62,.985,e)*(.55+.45*g.y);x*=1.-.10*smoothstep(.1,.8,e);
  vec3 n=normalize(vec3(g*e,z+.02));float F=.035+.90*pow(1.-n.z,4.);vec3 r=reflect(vec3(0.,0.,-1.),n);x=mix(x,env(r),clamp(F,0.,.92));
  if(uRf>.01){vec2 u=p+g*uBe*(.10+3.0*e*e);x=mix(x,INK,clamp(tex(uB,u,1.+e*2.)*uBa,0.,1.)*uRf*smoothstep(.35,.75,e)*smoothstep(1.,.94,e));}
  vec3 ir=spec(clamp((e-.84)/.15,0.,1.));x=mix(x,x*(.70+.72*ir),smoothstep(.84,.89,e)*smoothstep(1.,.975,e)*.55);
  /* the window, curved over the top, and its echo inside the bottom edge */
  vec2 m=vec2(dot(g,normalize(vec2(-.62,-.78))),dot(g,normalize(vec2(.78,-.62))));float arc=smoothstep(.60,.70,e)*smoothstep(.90,.82,e)*smoothstep(.55,.86,m.x);x+=vec3(1.)*arc*.62;float ar2=smoothstep(.80,.90,e)*smoothstep(.985,.94,e)*smoothstep(.35,.95,-m.x);x+=vec3(1.)*ar2*.55;
  x+=vec3(1.)*smoothstep(2.4,.5,-d)*(.12+.60*pow(abs(m.x),2.));c=mix(c,x,cov);}
 o=vec4(mix(vec3(.914,.918,.929),c,uGo),1.);}`;
let PZ,lh,la,lb,lp,ls,le,who='nora',deal='theo',tr={},pend=null,burst=null,lastT=0,vel=0,box={},drip=[];const Wo=new Spr(0,7,.22),Sq=new Spr(0,9,.35),sag=new Spr(0,3,.6),Tn=new Spr(0,3),tint=[1,1,1].map(v=>new Spr(v,3)),TI={healthy:[.62,.95,.74],warning:[1,.82,.50],red:[1,.52,.47]};
start({len:8,rest:[0,1.5,2.8,4.3,6.05,8],res:()=>2,
 pick(k,s){if(s.id==='who'){who=k;pend=k;if(RM){setSite(k);pend=null}else if(!burst)burst={u:0,done:false,r:Math.random()*6};if(T<3.7||T>4.8)goTo(4.3)}else{deal=k;setDeal(k);Wo.d+=RM?0:60}},
 init(){lh=layer('#h1');la=layer('#la');lb=layer('#lb');lp=layer('#pg');ls=layer('#sc');le=layer('#end');LAYERS.forEach(l=>l.now=1);PZ=prog(VSF,FS_LENS);setSite('nora')},
 layout(){const n=nar,el=$('#la'),nd=el.firstChild,R=D.createRange(),i=nd.data.indexOf('visitor');const rc=(a,b)=>{R.setStart(nd,a);R.setEnd(nd,b);const r=R.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width/2,r.height/2]},hi=rc(0,6),vi=rc(i,nd.data.length);
  /* the inside line: the same hello in the same place, and her name where "visitor" was */
  const L=$('#lb'),fs=parseFloat(getComputedStyle(el).fontSize);L.innerHTML='<span style="position:absolute">Hello,</span><b style="position:absolute">Nora</b>';const s=L.children[0],b=L.children[1];s.style.left=hi[0]-hi[2]+'px';b.style.left=vi[0]+(n?9:vw*.030)-b.offsetWidth/2+'px';s.style.top=b.style.top=0;L.style.height=el.offsetHeight+'px';
  const h=$('#h1').getBoundingClientRect(),c=$('#cta');c.style.top=h.bottom+26+'px';if(c._e)c._e.y=h.bottom+26;
  const q=(s,x,y)=>{const r=$(s).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width/2+x,r.height/2+y]},p=q('#pg',n?24:92,n?46:62),a=$('#ask'),be=fs*.17,bxx=vi[0]+vi[2]+be*1.12,byy=vi[1]+fs*.335-be*.80,nx=vi[0]+(n?9:vw*.030),nw=vi[2]+(n?13:vw*.036),e=[vw/2,a.offsetTop+a.offsetHeight/2,a.offsetWidth/2+(n?6:12),a.offsetHeight/2+(n?6:12)];if(n)p[2]=Math.min(p[2],vw/2-8);
  const r0=n?vw*.40:vh*.30,rl=n?vw*.205:Math.min(vw*.165,vh*.30),rs=n?vw*.19:Math.min(vh*.27,vw*.18),K=(...v)=>track(v),cy=vi[1];box={hi,vi,p,e};
  tr={x:K([0,vw/2],[.35,vw/2],[1.15,bxx],[1.75,bxx],[2.5,nx],[3.1,nx],[3.75,p[0]],[4.75,p[0]],[5.35,n?vw*.5:vw*.75],[6.55,n?vw*.5:vw*.75],[7.3,e[0]],[8,e[0]]),
   y:K([0,vh*(n?.90:1.02)],[.35,vh*(n?.88:.99)],[1.15,byy],[1.75,byy],[2.5,cy],[3.1,cy],[3.75,p[1]],[4.75,p[1]],[5.35,n?vh*.215:vh*.44],[6.55,n?vh*.215:vh*.44],[7.3,e[1]],[8,e[1]]),
   w:K([0,r0],[.35,r0*.96],[1.15,be],[1.75,be],[2.5,nw],[3.1,nw],[3.75,p[2]],[4.75,p[2]],[5.35,rs],[6.55,rs],[7.3,e[2]],[8,e[2]]),
   h:K([0,r0],[.35,r0*.96],[1.15,be],[1.75,be],[2.5,rl*1.04],[3.1,rl*1.04],[3.75,p[3]],[4.75,p[3]],[5.35,rs],[6.55,rs],[7.3,e[3]],[8,e[3]]),
   b:K([0,r0],[.35,r0*.96],[1.15,be],[1.75,be],[2.5,rl*(n?.42:.64)],[3.1,rl*(n?.42:.64)],[3.75,n?46:92],[4.75,n?46:92],[5.35,rs],[6.55,rs],[7.3,26],[8,26]),bd:K([0,1.72],[3.1,1.72],[3.75,.62],[4.75,.62],[5.35,1.72],[6.55,1.72],[7.3,.8],[8,.8]),m:K([0,.10],[1.5,.17],[2.1,.12],[2.5,.03],[3.1,.03],[3.75,0],[4.75,0],[5.35,.10],[8,0]),
   sh:K([0,vw*1.1],[.45,vw*1.1],[1.15,0],[8,0])}},
 frame(dt){const v=(T-lastT)/Math.max(dt,.004);const ac=v-vel;vel=mix(vel,v,.25);lastT=T;if(!RM){Wo.d+=cl(ac,-1.5,1.5)*26;Sq.t=cl(tr.x(T+.01)-tr.x(T-.01),-60,60)*vel*.0032}Wo.t=0;RM?Wo.set(0):Wo.step(dt);RM?Sq.set(0):Sq.step(dt);
  if(burst){burst.u=Math.min(1,burst.u+dt/1.5);if(!burst.done&&burst.u>=.5){burst.done=true;setSite(pend);pend=null}if(burst.u>=1){burst=null;Wo.d+=90;if(pend!==null)burst={u:0,done:false,r:Math.random()*6}}}
  const st=PEOPLE[deal].d.st,sc=T>4.9&&T<6.75;sag.t={healthy:0,warning:.5,red:1}[st];RM?sag.set(sag.t):sag.step(dt);Tn.t=sc?1:0;RM?Tn.set(Tn.t):Tn.step(dt);tint.forEach((s,i)=>{s.t=TI[st][i];RM?s.set(s.t):s.step(dt)})},
 draw(){let x=tr.x(T),y=tr.y(T),w=tr.w(T),h=tr.h(T),be=tr.b(T),k=nar?36:64;const sq=cl(Sq.v,-.22,.22),D_=[],sco=Math.min(ss(4.9,5.4,T),1-ss(6.5,7.1,T));w*=1+Math.abs(sq);h*=1-Math.abs(sq)*.6;if(T<.9)y+=RM?0:Math.sin(time*.8)*5*(1-T);if(sco>.5&&!RM)y+=Math.sin(time*.9)*5*sco;
  const g=cl(sag.v)*sco;
  if(g>.01){const R=w;D_.push(x+R*.05*g,y+R*(.42+.66*g),R*(.50-.20*g),1+g*.22);if(g>.72){const f=(g-.72)/.28,u=RM?.45:(time*.33)%1,gy=y+R*1.38,fall=u<.42?0:Math.pow((u-.42)/.58,2);D_.push(x+R*.05,gy-R*.06+R*.14*Math.min(u/.42,1)+fall*vh*.75,R*.115*f*Math.min(1,.45+u*1.4),1.12+fall*.5)}k=mix(k,R*.34,g)}
  let shrink=1;if(burst){const u=burst.u,o=Math.sin(Math.min(u,1)*pi),s=1-ss(.0,.34,u)+ss(.62,1,u);shrink=cl(s);const N=8,sp=ss(0,.5,u)*2.2+ss(.5,1,u)*2.2;for(let i=0;i<N;i++){const a=burst.r+i/N*pi*2+sp,rad=o*(.72+.28*Math.sin(i*2.4)),z=(nar?30:54)*(1+.45*Math.sin(i*1.7+burst.r))*ss(0,.22,u)*(1-ss(.80,1,u));D_.push(x+Math.cos(a)*w*.92*rad,y+Math.sin(a)*h*1.02*rad,Math.max(z,.6),1)}w=Math.max(w*shrink,1.2);h=Math.max(h*shrink,1.2);be=Math.min(be,Math.max(nar?26:46,h));k=nar?46:88}
  const dr=D_.slice(0,NB).flat();while(dr.length<NB*4)dr.push(0,0,0,1);const act=[[lh,lh,'#h1'],[la,lb,'#la'],[lp,lp,'#pg'],[ls,ls,'#sc'],[le,le,'#end']].map(([a,b,s])=>[a,b,tx(s)]).sort((a,b)=>b[2]-a[2])[0],pgx=act[0]===lp;
  scene.bind();gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);PZ.use().t('uA',0,act[0].tex).t('uB',1,act[1].tex).f('uAa',act[2]).f('uBa',act[2]).f('uCss',vw,vh).f('uQ',x,y,w,h).v('uD',4,dr).f('uTm',time).f('uR',Math.min(w,h,nar&&T>3.2&&T<5?mix(74,w,cl(Math.max(1-ss(3.2,3.75,T),ss(4.75,5,T)))):1e4)).f('uBe',be).f('uK',k).f('uWo',cl(Wo.v,-16,16)*Math.min(1,h/160)).f('uMg',tr.m(T)).f('uBd',tr.bd(T)).f('uRf',0).f('uShx',act[0]===la?tr.sh(T):0).f('uDim',pgx?1:0).f('uTn',cl(Tn.v)*.9).f('uTint',tint[0].v,tint[1].v,tint[2].v).f('uGo',ss(0,1,time+(RM?9:0)));tri();scene.resolve()}});
