/* BLOOM: one glass flower. It is shut for a stranger, and opens as a different flower for each person. */
MATS.dark={tint:[.16,.02,.09,.46],frost:20,bev:20,edge:.75,sh:.22,sat:1.35};MATS.clear={tint:[.2,.03,.1,.26],frost:9,bev:20,edge:.9,sh:.14,sat:1.3};
/* a species: petals, length, width, tip sharpness, curl, cup, ruffle, how flat it opens; then tip, middle, heart, and the two background colours */
const SP={any:{n:26,L:2.5,W:1.12,tip:.62,curl:.35,cup:.42,ruf:.0,flat:1.12,c:[[1,.36,.58],[.96,.16,.42],[1,.70,.42],[.42,.03,.20],[.12,.005,.06]]},
 nora:{n:54,L:2.35,W:.72,tip:.55,curl:.62,cup:.42,ruf:.03,flat:1.36,c:[[1,.50,.62],[.98,.15,.40],[1,.80,.40],[.60,.05,.26],[.16,.005,.08]]},
 theo:{n:30,L:2.6,W:1.16,tip:.80,curl:.95,cup:.30,ruf:.13,flat:1.30,c:[[1,.74,.30],[1,.36,.13],[1,.90,.45],[.66,.11,.05],[.20,.02,.03]]},
 priya:{n:42,L:2.5,W:.50,tip:.30,curl:.38,cup:.62,ruf:.0,flat:1.34,c:[[.62,.62,1],[.36,.26,.98],[.98,.60,1],[.17,.11,.56],[.05,.02,.20]]}};
const NP=54,GA=2.39996,LAY=3,KEY=['L','W','tip','curl','cup','ruf','flat'];
const VS_P=`in vec2 aP;uniform mat4 uVP;uniform vec4 uA,uB2;uniform float uN,uTm,uOpen,uId0,uWave,uDr,uDi,uStem;out vec3 vW,vN;out vec2 vP;flat out float vI,vD;
vec3 pt(vec2 q,float i,float o,float dr){float f=(i+.5)/uN;float u=q.x,v=q.y;float L=uA.x*mix(.46,1.,pow(f,.62)),W=uA.y*mix(.55,1.,sqrt(f));
 float w=W*pow(v,.60)*pow(max(1.-pow(v,mix(1.6,4.5,uA.z)),0.),mix(.95,.50,uA.z));
 float a00=mix(.26,.80,f);float a0=mix(a00,mix(.20,uB2.y,pow(f,.80)),o),k=mix(-1.92*a00,uA.w*mix(.5,1.1,f),o);a0+=dr*.55;k+=dr*1.25;
 float s=v*L,n=k/L;float a=a0+n*s;float x,y;if(abs(k)<.02){x=sin(a0)*s;y=cos(a0)*s;}else{x=(cos(a0)-cos(a))/n;y=(sin(a)-sin(a0))/n;}
 float cu=uB2.x*mix(1.9,1.,o)*w*u*u*.8;x-=cos(a)*cu;y+=sin(a)*cu;float ru=uB2.x*0.+uWave*sin(v*9.+u*2.+i*1.7)*u*u*v*L*.8;x+=cos(a)*ru;y-=-sin(a)*ru*.4;
 float side=u*w*mix(.86,1.,o);x+=.10*o+.03;float th=i*${GA}+(1.-o)*(.55*v+f*.4);vec3 P=vec3(x*cos(th)-side*sin(th),y,x*sin(th)+side*cos(th));if(o<.999){float R=x+cos(a)*cu+.02+.05*f,an=u*min(w*1.25/max(R,.10),1.45);P=mix(vec3(R*cos(th+an),y-sin(a)*cu,R*sin(th+an)),P,smoothstep(0.,.75,o));}return P;}
void main(){float i=uId0+float(gl_InstanceID);float f=i/uN;float o=smoothstep(0.,1.,clamp(uOpen*1.75-(1.-f)*.75,0.,1.));o+=.035*sin(uTm*.7+i*.9)*o;float dr=(i==uDi?uDr:0.);vec2 q=aP;
 vec3 p=pt(q,i,o,dr),a=pt(q+vec2(.02,0.),i,o,dr),b=pt(vec2(q.x,q.y-min(.02,q.y*.5)),i,o,dr);if(q.y>.985){vec2 z=vec2(q.x,.985);p=pt(q,i,o,dr);vec3 p0=pt(z,i,o,dr);vN=normalize(cross(p0-pt(z-vec2(0.,.02),i,o,dr),pt(z+vec2(.02,0.),i,o,dr)-p0));}else vN=normalize(cross(p-b,a-p));if(uStem>.5){float th=q.x*3.14159;float y=.10-q.y*4.6;vec3 cc=vec3(.10*sin(q.y*3.)*q.y,y,.06*sin(q.y*2.));float r=mix(.105,.075,smoothstep(0.,.12,q.y))+.07*exp(-q.y*26.);p=cc+vec3(sin(th)*r,0.,cos(th)*r);vN=vec3(sin(th),0.,cos(th));}vW=p;vP=q;vI=i;vD=dr;gl_Position=i>=uN?vec4(2.,2.,2.,1.):uVP*vec4(p,1.);}`;
const FS_P=`in vec3 vW,vN;in vec2 vP;flat in float vI,vD;out vec4 o;uniform sampler2D uBk;uniform vec2 uRes;uniform vec3 uEye,uC0,uC1,uC2,uK0,uK1;uniform float uN,uTm,uOpen,uGl,uDim,uSelI,uStem;uniform vec2 uSf;uniform mat4 uVP;uniform float uFog;
float sbx(vec3 d,vec3 L,vec2 s,float e){vec3 a=normalize(cross(vec3(0.,1.,0.01),L)),b=cross(L,a);float k=dot(d,L);vec2 q=vec2(dot(d,a),dot(d,b))/max(k,.001);return smoothstep(s.x+e,s.x-e,abs(q.x))*smoothstep(s.y+e,s.y-e,abs(q.y))*step(0.,k);}
void main(){vec3 V=normalize(vW-uEye),N=normalize(vN);if(dot(N,V)>0.)N=-N;float u=vP.x,v=vP.y,f=(vI+.5)/uN;
 float vein=sin(u*26.+sin(v*7.)*.5)*(1.-v*.6);N=normalize(N+cross(N,vec3(0.,1.,0.))*vein*.035);
 float nv=max(dot(-V,N),0.),F=.03+.97*pow(1.-nv,4.2);vec2 sc=(vec4(uVP*vec4(N,0.)).xy);vec2 uv=gl_FragCoord.xy/uRes;float th=mix(.5,1.,1.-v);
 vec3 b=vec3(0.);for(int i=0;i<3;i++)b[i]=textureLod(uBk,clamp(uv-sc*(.030+.009*float(i)),.002,.998),1.2+2.0*(1.-v))[i];
 if(uStem>.5){v=.5;u=.3;}vec3 c1=mix(uC1,uC0,smoothstep(.28,1.,v)),col=uStem>.5?mix(vec3(.10,.55,.34),vec3(.45,.95,.60),.35):mix(uC2,c1,smoothstep(.02,.46,v+.10*(1.-f)));
 col*=mix(1.,.72,smoothstep(.55,0.,abs(u))*(1.-v)*.6);
 vec3 Ld=normalize(vec3(-.45,.85,.35));float bl=.5+.5*dot(N,Ld),tr=pow(max(dot(V,Ld)*.5+.5,0.),2.);
 float ao=mix(.42,1.,smoothstep(.0,.62,v))*mix(.80,1.,smoothstep(0.,.8,f+v*.5));ao=mix(1.,ao,.9);
 vec3 body=col*(.40+.62*bl+.42*tr)*ao;vec3 glass=b*mix(vec3(1.),col*1.25+.10,.78)+col*.10;
 float cl=uStem>.5?.18:mix(.42,.80,smoothstep(.35,1.,v))*(1.-.5*pow(1.-nv,2.));vec3 c=mix(body,glass+body*.34,cl);
 vec3 R=reflect(V,N);vec3 en=mix(uK1*1.4,mix(uK0,uC0,.45)*1.1,smoothstep(-.4,.7,R.y))+vec3(1.,.95,.97)*(sbx(R,normalize(vec3(-.55,.72,.5)),vec2(.55,.18),.10)*1.0+sbx(R,normalize(vec3(.8,.25,.55)),vec2(.10,.70),.10)*.7);
 c=mix(c,en,F*.72);c+=vec3(1.)*pow(max(dot(R,normalize(vec3(-.4,.8,.45))),0.),120.)*.5;
 float ed=max(smoothstep(.94,1.,abs(u)),smoothstep(.985,1.,v));c+=mix(uC0,vec3(1.),.65)*ed*(.16+.55*pow(max(dot(normalize(vec3(N.x,abs(N.y),N.z)),Ld),0.),1.5));
 c+=uC2*exp(-dot(vW-vec3(0.,.35,0.),vW-vec3(0.,.35,0.))*1.5)*uGl;
 float g=dot(c,vec3(.3,.55,.15));c=mix(c,vec3(g)*vec3(.80,.80,.92)*.85,vD*.72);if(uDim>.001&&abs(vI-uSelI)>.5)c*=1.-uDim*.20;else c*=1.+uDim*.15;
 c=mix(c,mix(uK0,uK1,.5),clamp((length(vW-uEye)-uFog)*.05,0.,.35));if(uStem>.5)c=mix(c,mix(uK0,uK1,.6),smoothstep(uSf.x,uSf.y,vW.y)*.92);float mx=max(c.r,max(c.g,c.b));if(mx>.92)c=mix(c*(.92+.08*(1.-exp(-(mx-.92)*4.)))/mx,vec3(1.),smoothstep(1.05,2.3,mx)*.55);o=vec4(c,1.);}`;
const FS_BGB=RAY+`in vec2 vUv;out vec4 o;uniform vec3 uK0,uK1,uC0,uC1;uniform vec2 uCt;uniform float uTm,uAs,uOpen;void main(){vec2 p=(vUv-uCt)*vec2(uAs,1.);float r=length(p);vec3 c=mix(uK0,uK1,smoothstep(.0,1.05,r));c=mix(c,mix(uK0,uC1,.45),exp(-r*r*5.5)*(.30+.45*uOpen));
 float a=atan(p.y,p.x);float ry=.5+.5*sin(a*9.+uTm*.05+sin(a*4.-uTm*.07)*1.4);c+=uC1*ry*exp(-r*2.6)*.05;c+=mix(uC0,vec3(1.),.3)*exp(-pow(length((vUv-vec2(.2,1.05))*vec2(uAs,1.)),2.)*2.2)*.12;o=vec4(c,1.);}`;
const VS_S=`in vec3 aS;uniform mat4 uVP;uniform float uOpen,uTm,uPxs,uMd;uniform vec4 uMote;out float vK;flat out float vM;void main(){float i=float(gl_VertexID);vec3 p;float s;if(uMd<.5){float f=i/72.,r=.34*sqrt(f)*uOpen,a=i*${GA};float h=(.30+.42*(1.-f*f))*smoothstep(.2,.9,uOpen);p=vec3(cos(a)*r,h+.012*sin(uTm*1.3+i),sin(a)*r);s=.052*(1.-.35*f);}else{float k=i/28.;p=uMote.xyz+vec3(sin(uTm*2.+k*5.)*.05,cos(uTm*1.7+k*4.)*.05,0.)*k*3.+aS*k;s=mix(.16,.02,k)*uMote.w;}
 vK=i/72.;vM=uMd;gl_Position=uVP*vec4(p,1.);gl_PointSize=uPxs*s/gl_Position.w*(uMd<.5?1.:3.2);if(uMd<.5&&uOpen<.25)gl_Position=vec4(2.,2.,2.,1.);}`;
const FS_S=`in float vK;flat in float vM;out vec4 o;uniform vec3 uC2,uC0,uC1;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(vM>.5){float a=exp(-r*5.)+exp(-r*60.)*2.;a*=smoothstep(1.,.6,r);o=vec4((mix(uC2,vec3(1.),.45))*a*.30,0.);return;}if(r>1.)discard;vec3 n=vec3(q.x,-q.y,sqrt(1.-r));float d=.5+.5*dot(n,normalize(vec3(-.45,.8,.5)));vec3 c=mix(uC1*.6,mix(uC2,vec3(1.,.95,.8),.35),d);c+=pow(max(dot(n,normalize(vec3(-.35,.6,.75))),0.),40.)*.9;c+=pow(1.-n.z,2.)*uC2*.5;o=vec4(c,1.);}`;
let PP,PB_,PS_,pv,pcount,back,ev,tr={},who='nora',deal='theo',cur='any',nxt='any',par={},cam;const open=new Spr(0,3.4,.86),droop=new Spr(0,2.6,.62),dim=new Spr(0,4),flash=new Spr(0,3),col=SP.any.c.flat().map(v=>new Spr(v,5));KEY.forEach(k=>par[k]=new Spr(SP.any[k],6));let nn=SP.any.n,closing=false;
const PET={nora:33,priya:41,theo:0};
function petalFor(k){return k}
start({len:8,rest:[0,1.55,2.6,3.95,5.95,8],res:()=>1.4,
 pick(k,s){if(s.id==='who'){who=k;if(T<3.2||T>4.5)goTo(3.95)}else{deal=k;setDeal(k)}},
 init(){scene.o.ms=1;SHC=[.08,0,.04];lightDir=[-.55,-.83];K=30;PP=prog(VS_P,FS_P);PB_=prog(VSF,FS_BGB);PS_=prog(VS_S,FS_S);back=new Target({});
  const A=16,B=30,vs=[],ix=[];for(let j=0;j<=B;j++)for(let i=0;i<=A;i++)vs.push(i/A*2-1,Math.max(.002,1-Math.pow(1-j/B,1.9)));for(let j=0;j<B;j++)for(let i=0;i<A;i++){const a=j*(A+1)+i,b=a+1,c=a+A+1,d=c+1;ix.push(a,c,b,b,c,d)}pcount=ix.length;pv=gl.createVertexArray();gl.bindVertexArray(pv);const b=(t,d)=>{const x=gl.createBuffer();gl.bindBuffer(t,x);gl.bufferData(t,d,gl.STATIC_DRAW)};b(gl.ARRAY_BUFFER,new Float32Array(vs));const l=gl.getAttribLocation(PP.p,'aP');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);b(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix));gl.bindVertexArray(null);ev=gl.createVertexArray()},
 layout(){const n=nar;/* time, look-at height, distance, yaw, pitch, screen shift */
  const k=[[0,1.2,n?7.8:5.3,-.5,.12,n?0:.46,n?.36:.04],[.5,1.2,n?7.6:5.2,-.25,.16,n?0:.46,n?.36:.04],[1.4,1.25,n?6.6:4.7,.25,.06,n?0:.40,n?.34:.02],[2.1,1.1,n?7.4:5.6,.6,.18,n?0:.36,n?.34:0],[2.8,.7,n?9.2:6.6,.95,.62,n?0:.22,n?.30:.02],[3.4,.4,n?12.4:6.9,1.25,1.18,0,n?.40:-.24],[4.4,.4,n?12.2:6.7,1.75,1.26,0,n?.40:-.24],[5.3,.75,n?12:7.2,2.35,.46,n?0:.20,n?.40:-.10],[6.4,.75,n?11.8:7.0,2.60,.42,n?0:.20,n?.40:-.10],[7.5,.35,n?9.6:7.0,3.2,1.38,0,n?.36:0],[8,.35,n?9.6:6.9,3.4,1.38,0,n?.36:0]];
  'y d w p sx sy'.split(' ').forEach((nm,i)=>tr[nm]=track(k.map(r=>[r[0],r[i+1]])));tr.open=track([[0,.40],[.35,.42],[1.3,0],[1.5,0],[2.15,.02],[3.15,1],[8,1]])},
 frame(dt){const want=T>2.6?who:'any';
  if(want!==nxt){nxt=want;closing=T>2.95&&T<8.1&&cur!=='any'||T>2.95&&want==='any'}
  if(nxt!==cur&&(!closing||open.v<.30)){cur=nxt;closing=false;setSite(T>2.95?cur:'any');flash.v=1;flash.t=0;nn=SP[cur].n}
  if(T<2.95)setSite('any');else if(cur===nxt)setSite(cur);$('#who')._set(T>2.6?who:'any');$('#site').style.setProperty('--site',{any:'#8a1748',nora:'#c2185b',theo:'#bf3c06',priya:'#4b35d6'}[cur]);
  const S=SP[cur];KEY.forEach(k=>{par[k].t=S[k];RM?par[k].set(S[k]):par[k].step(dt)});S.c.flat().forEach((v,i)=>{col[i].t=v;RM?col[i].set(v):col[i].step(dt)});
  const base=tr.open(T);open.t=closing?-.05:cur==='any'&&T>2.95?.10:base;open.w=closing?7.5:T<3.1&&!RM?14:3.4;open.z=closing?1:.80;RM?open.set(open.t):open.step(dt);flash.step(dt);
  const sc=T>4.8&&T<6.75;droop.t=sc?(deal==='theo'?1:deal==='priya'?.46:0):0;droop.step(dt);dim.t=sc?1:0;dim.step(dt);if(RM){droop.set(droop.t);dim.set(dim.t)}
  $('#say h2').firstChild.textContent!==0&&swapSay();
  const y=tr.w(T)+ptr.x*.10+time*.018,p=cl(tr.p(T)-ptr.y*.05,.02,1.5),d=tr.d(T);const at=[0,tr.y(T),0];cam=camera(V.add(at,[Math.sin(y)*Math.cos(p)*d,Math.sin(p)*d,Math.cos(y)*Math.cos(p)*d]),at,.72,tr.sx(T),tr.sy(T),.2,60);
  this.yaw=y},
 draw(){const c=cam,C=n=>[col[n*3].v,col[n*3+1].v,col[n*3+2].v],o=Math.max(open.v,0),S=SP[cur],n=nn;
  /* the petal nearest the camera's right hand is the one Scout points at */
  const want=this.yaw*-1+pi/2+(nar?0:-.35);let di=0,bd=9;for(let i=Math.floor(n*.62);i<n;i++){const a=((i*GA-want)%(2*pi)+3*pi)%(2*pi)-pi;if(Math.abs(a)<bd){bd=Math.abs(a);di=i}}if(this.di===undefined||dim.v<.02)this.di=di;di=this.di;
  const cols=P=>P.f('uC0',...C(0)).f('uC1',...C(1)).f('uC2',...C(2)).f('uK0',...C(3)).f('uK1',...C(4)).f('uTm',time).f('uOpen',o);
  scene.bind();gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.clear(gl.DEPTH_BUFFER_BIT);const ct=c.at([0,.4,0]);cols(PB_.use()).f('uCt',ct[0]/vw,1-ct[1]/vh).f('uAs',vw/vh);tri();
  back.size(scene.w/2,scene.h/2);const grab=()=>{scene.resolve(false);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,scene.fb);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,back.fb);gl.blitFramebuffer(0,0,scene.w,scene.h,0,0,back.w,back.h,gl.COLOR_BUFFER_BIT,gl.LINEAR);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,back.tex);gl.generateMipmap(gl.TEXTURE_2D);scene.bind()};
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);const top=Math.sin(cl(tr.p(T),0,1.5))>.5||o<.5,cuts=[1,.72,.42,.18,0];const st=()=>{gl.enable(gl.DEPTH_TEST);cols(PS_.use()).m('uVP',c.vp).f('uPxs',scene.h/(2*Math.tan(.36))).f('uMd',0);gl.bindVertexArray(ev);gl.drawArrays(gl.POINTS,0,72)};
  for(let g=0;g<4;g++){const a=Math.floor(n*cuts[g+1]),b=Math.floor(n*cuts[g]);grab();cols(PP.use()).t('uBk',0,back.tex).f('uRes',scene.w,scene.h).f('uEye',...c.eye).m('uVP',c.vp).f('uA',par.L.v,par.W.v,par.tip.v,par.curl.v).f('uB2',par.cup.v,par.flat.v,0,0).f('uWave',par.ruf.v).f('uN',n).f('uId0',a).f('uDr',droop.v).f('uDi',di).f('uSelI',di).f('uDim',cl(dim.v)).f('uGl',.35+.9*cl(o)+flash.v*1.8).f('uFog',tr.d(T));gl.bindVertexArray(pv);gl.drawElementsInstanced(gl.TRIANGLES,pcount,gl.UNSIGNED_SHORT,0,b-a)}
  gl.enable(gl.DEPTH_TEST);PP.use().f('uStem',1).f('uSf',nar?.0:-.4,nar?-1.5:-3.6).f('uId0',0);gl.bindVertexArray(pv);gl.drawElementsInstanced(gl.TRIANGLES,pcount,gl.UNSIGNED_SHORT,0,1);PP.f('uStem',0);
  st();const m=ss(1.95,2.15,T)*(1-ss(2.62,2.80,T));if(m>.01){const u=ss(1.95,2.7,T),ey=c.R,p=V.add(V.add(V.mul(ey,mix(-2.6,0,u)),[0,mix(2.9,1.7,u)+Math.sin(u*9)*.25*(1-u),0]),V.mul(c.F,-(1-u)*.8));gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);cols(PS_.use()).m('uVP',c.vp).f('uPxs',scene.h/(2*Math.tan(.36))).f('uMd',1).f('uMote',...p,m);gl.bindVertexArray(ev);gl.vertexAttrib3f(Math.max(0,gl.getAttribLocation(PS_.p,'aS')),-ey[0]*1.3,.5,-ey[2]*1.3);gl.drawArrays(gl.POINTS,0,28);gl.depthMask(true);gl.disable(gl.BLEND)}
  gl.bindVertexArray(null);scene.resolve()}});
function swapSay(){const h=$('#say h2'),t=who==='any'||T<2.95?'And your site opens.':who==='theo'?'And your site opens for him.':'And your site opens for her.';if(h.textContent!==t)h.textContent=t}
