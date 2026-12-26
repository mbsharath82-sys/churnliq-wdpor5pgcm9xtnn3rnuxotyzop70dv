/* LEVEL: the browser window is a tank. Scrolling pours, and the words are different below the waterline. */
MATS.regular={tint:[1,1,1,.36],frost:9,bev:22,edge:1,sh:.14,sat:1.3};SHC=[.03,.09,.18];
const NW=192,ND=10,h=new Float32Array(NW),v_=new Float32Array(NW),row=new Float32Array(NW);
const FS_LEV=`in vec2 vUv;out vec4 o;uniform sampler2D uA,uB,uH;uniform vec2 uCss;uniform float uL,uTm,uAa,uBa,uCalm,uTn,uGo;uniform vec4 uDr[${ND}],uBu[6];uniform vec3 uTint;
float hh(float x){float u=clamp(x/uCss.x,0.,1.)*${NW}.-.5,i=floor(u),f=u-i,a=1.-f;float w0=a*a*a/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w2=(4.-6.*a*a+3.*a*a*a)/6.,w3=f*f*f/6.,s=0.;ivec4 k=clamp(ivec4(int(i)-1,int(i),int(i)+1,int(i)+2),0,${NW - 1});
 s=w0*texelFetch(uH,ivec2(k.x,0),0).r+w1*texelFetch(uH,ivec2(k.y,0),0).r+w2*texelFetch(uH,ivec2(k.z,0),0).r+w3*texelFetch(uH,ivec2(k.w,0),0).r;return s+2.6*sin(x*.0062+uTm*.9)+1.7*sin(x*.0121-uTm*1.25)+.9*sin(x*.023+uTm*1.9);}
float smn(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*h*k/6.;}
/* below zero is inside the liquid */
float lq(vec2 p,out float bub){float yf=uL+hh(p.x);float d=(yf-p.y)*.93;for(int i=0;i<${ND};i++){vec4 q=uDr[i];if(q.z<.5)continue;vec2 w=p-q.xy;float st=clamp(q.w,-.35,.6);w.y*=1.-st*.42;w.x*=1.+st*.5;if(w.y<0.)w.x*=1.+max(st,0.)*max(-w.y/q.z,0.)*.55;d=smn(d,length(w)-q.z,uCss.x>820.?74.:52.);}
 bub=1e4;for(int i=0;i<6;i++){vec4 q=uBu[i];if(q.z<.5)continue;float b=length(p-q.xy)-q.z;bub=min(bub,b);}return d;}
vec2 uvo(vec2 p){return p/uCss;}
vec3 spec(float s){return clamp(1.-abs(vec3(s)-vec3(.17,.5,.83))*vec3(2.7,2.9,2.7),0.,1.);}
float cau(vec2 p){vec3 k=vec3(p,uTm*.22);mat3 m=mat3(-2.,-1.,2.,3.,-2.,1.,1.,2.,2.);float a,b,c;k=k*m*.5;a=length(.5-fract(k));k=k*m*.4;b=length(.5-fract(k));k=k*m*.3;c=length(.5-fract(k));return pow(min(min(a,b),c),7.)*25.;}
vec3 wall(vec2 p){vec2 q=p/uCss;return mix(vec3(.995,.997,1.),vec3(.925,.940,.957),smoothstep(.15,1.15,length((q-vec2(.5,.34))*vec2(.85,1.))));}
void main(){vec2 p=vec2(vUv.x,1.-vUv.y)*uCss;float bu,b2;float d=lq(p,bu);const float E=1.2;vec2 g=vec2(lq(p+vec2(E,0.),b2)-lq(p-vec2(E,0.),b2),lq(p+vec2(0.,E),b2)-lq(p-vec2(0.,E),b2));float gl=length(g)/(2.*E);g/=max(length(g),1e-4);d/=max(gl,.55);
 vec3 INK=vec3(.045,.072,.115);vec3 c=wall(p);float yf=uL+hh(p.x),a=textureLod(uA,uvo(p),0.).r*uAa;
 float yb=uL-uCss.y*.030+.55*hh(p.x*.94+uCss.x*.03);                                 // the far edge of the surface
 float cov=smoothstep(.7,-.7,d);
 if(cov<1.){vec3 s=mix(c,INK,a);float bd=smoothstep(-1.,1.,p.y-yb)*smoothstep(2.,-1.,p.y-yf)*step(8.,uCss.y-uL);
  if(bd>0.){float k=clamp((p.y-yb)/max(yf-yb,4.),0.,1.);float sl=(hh(p.x+7.)-hh(p.x-7.))/14.;vec2 u=p+vec2(sl*90.,-10.*(1.-k)-6.*sin(p.x*.02+uTm));float a2=textureLod(uA,uvo(u),1.).r*uAa;vec3 top=mix(vec3(.90,.945,.975),vec3(.76,.86,.93),k*k)*mix(vec3(1.),uTint*1.05,uTn*.5);top+=vec3(.12)*smoothstep(.2,.9,sin(p.x*.011+k*3.+uTm*.7)*.5+.5+sl*3.);top=mix(top,INK,a2*.75);top+=vec3(1.)*exp(-pow((p.y-yb-1.)/1.1,2.))*.5;s=mix(s,top,bd*.92);}
  float sh=exp(-max(d,0.)/16.)*.10*smoothstep(yb+2.,yb-6.,p.y);s*=1.-sh;c=s;}
 if(cov>0.){float R=uCss.x>820.?54.:40.,e=1.-clamp(-d/R,0.,1.);float le=(1.-pow(1.-pow(e,2.4),.45));float dep=clamp((p.y-yf)/uCss.y,0.,1.);
  float sl=(hh(p.x+9.)-hh(p.x-9.))/18.;vec2 wob=(uCss.x>820.?1.:.45)*vec2(clamp(sl,-.25,.25)*90.*exp(-dep*4.),clamp(sl,-.25,.25)*24.)+(uCss.x>820.?1.:.6)*(.35+2.2*(1.-uCalm))*vec2(sin(p.y*.021+uTm*1.6),cos(p.x*.017+uTm*1.3));
  bool ib=bu<14.;vec2 bn=vec2(0.);float be=0.;if(bu<0.){for(int i=0;i<6;i++){vec4 q=uBu[i];if(q.z>.5&&length(p-q.xy)<q.z){bn=(p-q.xy)/q.z;be=1.;}}}
  vec3 x=vec3(0.),w=vec3(0.);for(int i=0;i<10;i++){float q=(float(i)+.5)/10.,k=1.+(q-.5)*.55;vec3 sw=spec(q);vec2 u=p-g*le*R*1.55*k+wob*(1.+(q-.5)*.5);u-=bn*be*dot(bn,bn)*60.*k;
   vec3 s=wall(u);float ab=textureLod(uB,uvo(u),min(le*9.,4.5)).r*uBa*(1.-.55*smoothstep(.05,.5,le));s=mix(s,INK,ab);x+=s*sw;w+=sw;}x/=w;
  vec3 deep=mix(vec3(.430,.670,.850),uTint,uTn*.85),pale=mix(vec3(.800,.905,.965),mix(vec3(1.),uTint,.50),uTn*.9);
  x*=mix(pale,deep,smoothstep(0.,1.25,dep)*.62+.04);float ca=cau(vec2(p.x+wob.x*1.5,p.y*1.5)*.0026+3.);x+=vec3(.75,.92,1.)*min(ca,1.6)*.20*exp(-dep*1.7)*smoothstep(0.,.05,dep)*(1.-.4*uTn);
  float li=dot(g,normalize(vec2(-.45,-.89)));x*=1.-.26*smoothstep(.35,1.,e)*(1.-max(li,0.)*.6);x+=vec3(1.)*(smoothstep(.60,1.,e)*pow(max(li,0.),2.5)*.16+smoothstep(2.6,.6,-d)*(.25+.75*pow(abs(li),2.))*.62);x+=vec3(1.)*pow(max(-li,0.),3.)*smoothstep(.45,.9,e)*smoothstep(1.,.8,e)*.35;
  x+=vec3(1.)*exp(-pow((d+9.)/2.4,2.))*.18;
  if(be>0.){float r=length(bn);x+=vec3(1.)*smoothstep(.80,.97,r)*.55*(.4+.6*max(dot(bn,vec2(-.5,-.8)),0.));x+=vec3(1.)*exp(-dot(bn-vec2(-.35,-.42),bn-vec2(-.35,-.42))*60.)*.9;x*=1.-.14*smoothstep(.5,.95,r);}
  c=mix(c,x,cov);}
 o=vec4(mix(vec3(.98),c,uGo),1.);}`;
let PL,hT,tr={},who='nora',deal='theo',lh,la,lp,ls,le,vel=0,pv=0,lastT=0,drops=[],bubs=[],pend=null,want=null,calm=1,ambient=2;const Lv=new Spr(.8,2.6,.72),Tn=new Spr(0,3),tint=[.6,.8,1].map(x=>new Spr(x,3)),TI={healthy:[.52,.88,.68],warning:[1,.80,.44],red:[1,.46,.40]};
const surf=x=>{const u=cl(x/vw)*NW-.5,i=cl(Math.floor(u),0,NW-1),j=Math.min(i+1,NW-1);return Lv.v*vh+mix(h[i],h[j],cl(u-i))};
const kick=(x,r,p)=>{const c=x/vw*NW,s=Math.max(r*1.25/(vw/NW),2.2);for(let i=0;i<NW;i++){const d=(i-c)/s;v_[i]+=p*(1-d*d*.55)*Math.exp(-d*d*.5)}};
function drop(x,y,r,vy=0,vx=0,main=0){if(drops.length<ND-1)drops.push({x,y,r,vx,vy,main})}
start({len:8,rest:[0,1.4,2.7,4,6,8],res:()=>2,
 pick(k,s){if(s.id==='who'){who=k;pend=k;if(T<3.1||T>4.6)goTo(4)}else{deal=k;setDeal(k)}},
 init(){lh=layer('#h1');la=layer('#any');lp=layer('#pg');ls=layer('#sc');le=layer('#end');LAYERS.forEach(l=>l.now=1);PL=prog(VSF,FS_LEV);setSite('nora');hT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,hT);gl.texStorage2D(gl.TEXTURE_2D,1,gl.R32F,NW,1);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);addEventListener('pointerdown',e=>{if(!e.target.closest('a,button,input')&&e.clientY<Lv.v*vh)drop(e.clientX,e.clientY,nar?16:22)})},
 layout(){const n=nar;tr.l=track([[0,n?.80:.795],[.8,n?.82:.83],[1.75,n?.82:.83],[2.0,n?.80:.80],[2.75,.055],[4.7,.045],[5.1,.5],[6.6,.5],[7.3,n?.64:.655],[8,n?.64:.655]]);const r=$('#h1').getBoundingClientRect();$('#cta').style.top=r.bottom+26+'px';const a=$('#ask')._e;if(a)a.y=0},
 frame(dt){const pg=T>3&&T<4.85,sc=T>4.85&&T<6.7;
  /* choosing someone drains the page, changes the words, and pours it back */
  let L=tr.l(T);if(pend!==null){L=.93;if(Lv.v>.84||RM){if(pend!=='any'){setSite(pend);pend=null;if(!RM)drop(vw*(.3+.4*Math.random()),-40,nar?24:36,300)}else pend=null}}else if(pg&&who==='any')L=.90;
  if(!pg&&pend!==null&&T<2)pend=null;if(sc)L={healthy:.05,warning:nar?.76:.735,red:nar?.86:.90}[PEOPLE[deal].d.st];Lv.t=L;Lv.w=pend!==null?7:sc?3.4:pg&&Lv.v>.2?3.3:9;Lv.z=pend!==null?1:.80;const l0=Lv.v;RM?Lv.set(L):Lv.step(dt);
  $('#who')._set(who);const C=TI[sc?PEOPLE[deal].d.st:'healthy'];Tn.t=sc?1:0;[[Tn,Tn.t],...tint.map((s,i)=>[s,C[i]])].forEach(([s,t])=>{s.t=t;RM?s.set(t):s.step(dt)});
  /* waves */
  vel=(T-lastT)/Math.max(dt,.004);const acc=cl((vel-pv)*.8,-.5,.5);pv=mix(pv,vel,.35);if(lastT<1.72&&T>=1.72&&vel>0&&!RM)drop(vw*.5,-50,nar?30:46,260,0,1);lastT=T;
  if(!RM){for(let i=0;i<NW;i++){const u=i/NW-.5;v_[i]+=acc*u*78}ambient-=dt;if(ambient<0){ambient=2.6+Math.random()*3;kick(Math.random()*vw,60,(Math.random()-.5)*46)}
   const c=620,dx=vw/NW,n=Math.min(8,Math.max(1,Math.ceil(dt*c/dx/.8))),s=Math.min(dt/n,.8*dx/c),k=c*c/dx/dx;for(;n>0&&s>0;){for(let q=0;q<n;q++){for(let i=0;i<NW;i++){const a=h[i?i-1:0],b=h[i<NW-1?i+1:i];row[i]=(a+b-2*h[i])*k-h[i]*1.6-v_[i]*.85}for(let i=0;i<NW;i++){v_[i]=cl(v_[i]+row[i]*s,-4e3,4e3);h[i]+=v_[i]*s;h[i]=cl(h[i],-vh*.10,vh*.10)}for(let i=1;i<NW-1;i++)v_[i]+=(v_[i-1]+v_[i+1]-2*v_[i])*.055}break}
   for(const d of drops){d.vy+=2300*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;const y=surf(d.x);if(d.y>y-2&&d.vy>0){d.dead=1;kick(d.x,d.r,d.vy*d.r*.021);if(d.r>13){const n=d.r>28?5:3;for(let i=0;i<n;i++)drop(d.x+(i-(n-1)/2)*d.r*.75,y-14,d.r*(.16+.20*Math.random()),-(420+Math.random()*430)*(d.r>28?1.25:.8),(i-(n-1)/2)*(80+Math.random()*70));for(let i=0;i<(d.r>28?5:2)&&bubs.length<6;i++)bubs.push({x:d.x+(Math.random()-.5)*d.r*3,y:y+60+Math.random()*130,r:4+Math.random()*d.r*.25,p:Math.random()*6})}}}
   drops=drops.filter(d=>!d.dead&&d.y<vh+80);for(const b of bubs){b.y-=(46+b.r*3.4)*dt;b.x+=Math.sin(time*2.4+b.p)*14*dt;if(b.y-b.r<surf(b.x)+7){b.dead=1;kick(b.x,b.r*1.5,-b.r*3)}}bubs=bubs.filter(b=>!b.dead)}
  let E=0;for(let i=0;i<NW;i++)E+=Math.abs(v_[i]);calm=mix(calm,1-cl(E/NW/90),.06);
  const a=$('#ask')._e,y=surf(vw/2),sl=(surf(vw/2+90)-surf(vw/2-90))/180;a.oy=y-a.h*.62},
 draw(){gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,hT);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,NW,1,gl.RED,gl.FLOAT,h);
  const dr=[];const gr=ss(1.05,1.7,T)*(T<1.72?1:0);if(gr>.01)dr.push(vw*.5,-(nar?52:80)+gr*(nar?74:112)+Math.sin(time*2)*1.5,(nar?30:46)*(.55+.45*gr),.12+gr*.2);drops.forEach(d=>dr.push(d.x,d.y,d.r,cl(d.vy/2600,-.3,.5)));while(dr.length<ND*4)dr.push(0,0,0,0);const bu=[];bubs.forEach(b=>bu.push(b.x,b.y,b.r,0));while(bu.length<24)bu.push(0,0,0,0);
  const pga=tx('#any'),S=[[lh,lh,tx('#h1')],[la,lp,pga],[ls,ls,tx('#sc')],[le,le,tx('#end')]].sort((a,b)=>b[2]-a[2])[0];
  scene.bind();gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);PL.use().t('uA',0,S[0].tex).t('uB',1,S[1].tex).t('uH',2,hT).f('uAa',S[2]).f('uBa',S[2]).f('uCss',vw,vh).f('uL',Lv.v*vh).f('uTm',time).f('uCalm',calm).f('uTn',cl(Tn.v)).f('uTint',tint[0].v,tint[1].v,tint[2].v).f('uGo',ss(0,1.1,time+(RM?9:0))).v('uDr',4,dr.slice(0,ND*4)).v('uBu',4,bu.slice(0,24));tri();scene.resolve()}});
