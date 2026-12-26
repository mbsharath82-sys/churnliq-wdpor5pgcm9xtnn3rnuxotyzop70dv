/* DOOR: a pane of ribbed glass with a light on behind it. The ribs melt wherever there is something to know. */
MATS.regular={tint:[1,1,1,.40],frost:12,bev:20,edge:1,sh:.16,sat:1.4};SHC=[.05,.10,.18];
const FS_DOOR=`in vec2 vUv;out vec4 o;uniform sampler2D uA,uB;uniform vec2 uCss;uniform vec4 uD,uF,uH0,uH1;uniform vec3 uTint;uniform float uAa,uBa,uTm,uRib,uSh,uSoft,uFo,uPage,uInk,uSpill,uAmp,uPw,uTn,uRd,uFc;uniform vec2 uPt;
float bx(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float smn(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float n1(vec2 p){return sin(p.x*1.7+sin(p.y*1.3+uTm*.35))*sin(p.y*1.9-uTm*.27+cos(p.x*.8));}
/* distance to the melted part of the glass */
float hole(vec2 p){float w=7.*n1(p*.0065)+2.*n1(p*.014+4.);float a=uH0.z<=0.?1e4:bx(p-uH0.xy,uH0.zw,min(min(uH0.z,uH0.w),uRd)),b=uH1.z<=0.?1e4:bx(p-uH1.xy,uH1.zw,min(min(uH1.z,uH1.w),uRd));return smn(a,b,150.)+w;}
float fig(vec2 p,float s){vec2 q=(p-uF.xy)/uF.z;float h=length((q-vec2(0.,-.80))*vec2(1.04,.96))-.35,b=bx(q-vec2(0.,.95),vec2(.70,1.28),.62);float d=smn(h,b,.16)*uF.z;return smoothstep(s,-s,d);}
vec3 back(vec2 p,float ex){vec2 z=p/uCss;vec3 c=mix(vec3(.895,.922,.952),vec3(.735,.790,.855),smoothstep(-.1,1.15,z.y*.75+abs(z.x-.42)*.55));c=mix(c,c*uTint*1.16,.15*uTn);
 float s=uSoft+ex,d=bx(p-uD.xy,uD.zw,26.),L=smoothstep(s,-s,d);vec2 q=(p-uD.xy)/uD.zw;vec3 lc=mix(mix(vec3(1.),uTint*1.05,uTn*(.45+.45*clamp(q.y*.5+.5,0.,1.))),vec3(1.),uPage);
 float v=1.;c=mix(c,lc,(exp(-max(d,0.)/210.)*.42+exp(-max(d,0.)/50.)*.22)*(1.-.4*uPage)*uPw);
 float fy=uD.y+uD.w;if(p.y>fy&&uSpill>.01){float t=(p.y-fy)/max(uCss.y-fy,40.);float w=uD.z*(1.+t*1.1);c=mix(c,lc,.72*uSpill*uPw*smoothstep(50.+90.*t+ex,-50.-90.*t,abs(p.x-uD.x)-w)*exp(-t*2.2));}
 float f=fig(p,s*.55+3.)*uFo*mix(1.,smoothstep(uD.y+uD.w+4.,uD.y+uD.w-46.,p.y),uFc);c=mix(c,lc*v,L*uPw);vec3 fc=mix(vec3(.30,.40,.53),vec3(.50,.60,.72),smoothstep(-1.2,1.6,(p.y-uF.y)/uF.z));fc=mix(fc,fc*uTint*1.25,uTn*.8);c=mix(c,fc,f*.94);return c;}
vec2 uvo(vec2 p){return p/uCss;}
vec3 spec(float s){return clamp(1.-abs(vec3(s)-vec3(.17,.5,.83))*vec3(2.7,2.9,2.7),0.,1.);}
void main(){vec2 p=vec2(vUv.x,1.-vUv.y)*uCss;const float E=1.5;float d=hole(p);vec2 g=vec2(hole(p+vec2(E,0.))-d,hole(p+vec2(0.,E))-d)/E;g/=max(length(g),1e-3);
 float m=smoothstep(-2.,58.,d)*uAmp;                       // how ribbed it is here
 float wv=(1.-m)*m*4.;float bend=wv*uRib*.16*sin(p.y*.016+uTm*.5+p.x*.004)+uAmp*uRib*.10*sin(p.y*.0045+uSh*.01);
 float x=(p.x+uSh+bend)/uRib,s=fract(x)*2.-1.,id=floor(x);float s2=s*s,sl=s/sqrt(1.18-s2);      // a half-round rib
 float t=(d-10.)/17.,rim=exp(-t*t)*step(.02,uAmp),rs=-2.*t*rim;                       // the melt gathers in a bead along its edge
 vec3 c=vec3(0.),w=vec3(0.);float lod=m*1.6;for(int i=0;i<9;i++){float q=(float(i)+.5)/9.;vec3 sw=spec(q);float M=1.+.20*(q-.5);
  vec2 u=p+vec2(sl*uRib*1.32*m*M,0.)+g*rs*30.*(1.+.5*(q-.5));u.y+=m*(q-.5)*7.;vec3 b=back(u,m*16.);
  float a=textureLod(uA,uvo(u),lod).r*uAa+textureLod(uB,uvo(u),lod).r*uBa;a*=smoothstep(52.,14.,d);vec3 ink=vec3(.055,.080,.125);b=mix(b,ink,clamp(a,0.,1.));c+=b*sw;w+=sw;}
 c/=w;vec3 am=back(p+vec2(-uRib*1.5,0.),120.)*.6+back(p+vec2(uRib*2.,-60.),160.)*.4;float al=dot(am,vec3(.33));
 float ed=smoothstep(.62,1.,abs(s));c*=mix(vec3(1.),vec3(.62,.70,.80),m*ed*ed*.80);c*=1.-m*.055*(s*.5+.5);c+=vec3(1.)*m*(pow(max(1.-abs(s+.58)*3.6,0.),2.)*.20+pow(max(1.-abs(s-.80)*8.,0.),2.)*.12);
 vec2 L=normalize(vec2(-.5,-.85));float li=dot(g,L)*sign(-t);c*=mix(vec3(1.),vec3(.70,.78,.88),rim*(.30+.55*pow(max(-li,0.),2.)));c+=vec3(1.)*rim*(pow(max(li,0.),3.)*.55+.03);
 c+=vec3(1.)*exp(-pow((d-1.5)/1.1,2.))*(.10+.50*pow(abs(li),2.))*step(.02,uAmp);c*=1.-.16*exp(-pow((d+3.)/3.,2.))*step(.02,uAmp);
 o=vec4(c,1.);}`;
let P_,lh,l1,l2,lp,ls,le,tr={},who='nora',deal='theo',boxes={},vel=0,lastT=0,sh=0;
const melt=new Spr(1,4.2,.78),amp=new Spr(1,4),Tn=new Spr(0,3.4),tint=[.62,.80,1].map(v=>new Spr(v,3.2)),TI={cool:[.62,.80,1],healthy:[.46,.90,.62],warning:[1,.74,.34],red:[1,.33,.27]};let shut=0,shutD=0,pend=null,pendD=null;const melD=new Spr(1,4.2,.78);
start({len:8,rest:[0,1.55,2.75,4.25,6.05,8],res:()=>2,
 pick(k,s){if(s.id==='who'){who=k;pend=k;shut=1;if(T<3.6||T>4.8)goTo(4.25)}else{deal=k;pendD=k;shutD=1}},
 init(){lh=layer('#h1');l1=layer('#t1');l2=layer('#t2');lp=layer('#pg');ls=layer('#sc');le=layer('#end');LAYERS.forEach(l=>l.now=1);P_=prog(VSF,FS_DOOR);setSite('nora')},
 layout(){const n=nar,box=(s,px,py)=>{const r=$(s).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width/2+px,r.height/2+py]};
  boxes={h:box('#h1',54,n?60:90),1:box('#t1',54,64),2:box('#t2',54,64),p:box('#pg',n?26:80,n?40:62),s:box('#sc',n?54:84,n?34:74),e:[vw/2,vh*.5-6,Math.min(vw*(n?.52:.40),n?999:600),n?250:262]};boxes.h[1]+=n?34:30;if(n)['h',1,2,'p','s','e'].forEach(k=>{const b=boxes[k];b[0]=vw/2;b[2]=vw/2-5});
  const X=n?.5:.735,dw=n?vw*.27:Math.min(vw*.115,vh*.2),dh=n?vh*.185:vh*.345,dy=n?vh*.285:vh*.5,b=boxes.p,pw=b[2],ph=b[3],K=k=>track(k);
  tr={x:K([[0,vw*X],[3.05,vw*X],[3.5,b[0]],[4.8,b[0]],[5.25,vw*(n?.62:.76)],[6.6,vw*(n?.62:.76)],[7.3,vw*.5],[8,vw*.5]]),y:K([[0,dy],[3.05,dy],[3.5,b[1]],[4.8,b[1]],[5.25,n?vh*.25:vh*.5],[6.6,n?vh*.25:vh*.5],[7.3,vh*1.06],[8,vh*1.02]]),
   w:K([[0,dw],[1.6,dw*1.12],[2.7,dw*1.12],[3.05,dw*1.1],[3.5,pw],[4.8,pw],[5.25,dw*.62],[6.6,dw*.58],[7.3,vw*.62],[8,vw*.7]]),h:K([[0,dh],[3.05,dh*1.02],[3.5,ph],[4.8,ph],[5.25,n?vh*.15:dh*.82],[6.6,n?vh*.15:dh*.8],[7.3,vh*.10],[8,vh*.16]]),
   so:K([[0,20],[2.4,16],[3.1,16],[3.5,1.2],[4.75,1.2],[5.2,20],[6.6,22],[7.3,130],[8,170]]),pg:K([[3.05,0],[3.5,1],[4.75,1],[5.05,0]]),
   fs:K([[0,dh*.50],[1.4,dh*.66],[2.4,dh*.74],[3.1,dh*.80],[5,dh*.42],[5.3,n?dh*.36:dh*.44],[6.6,n?dh*.30:dh*.36]]),fx:K([[0,.18],[1,0],[5,0],[5.3,.02],[6.6,.30]]),fo:K([[2.95,1],[3.3,0],[4.95,0],[5.3,1],[6.55,1],[6.9,0]])}},
 frame(dt){if(shut&&melt.v<.06||RM&&shut){shut=0;setSite(pend==='any'?'any':pend);pend=null}melt.t=shut?-.04:1;melt.w=shut?9:4.6;melt.z=shut?1:.74;RM?melt.set(1):melt.step(dt);
  if(shutD&&melD.v<.06||RM&&shutD){shutD=0;setDeal(pendD)}melD.t=shutD?-.04:1;melD.w=shutD?9:4.6;melD.z=shutD?1:.74;RM?melD.set(1):melD.step(dt);
  const sc=T>4.85&&T<6.75,C=TI[sc?PEOPLE[deal].d.st:'cool'];Tn.t=sc?1:0;RM?Tn.set(Tn.t):Tn.step(dt);tint.forEach((s,i)=>{s.t=C[i];RM?s.set(s.t):s.step(dt)});vel=mix(vel,(T-lastT)/Math.max(dt,.004),.2);lastT=T;sh+=(RM?0:dt*2.2)+vel*dt*36},
 draw(){const G=(a,b,c,d)=>Math.min(ss(a,b,T),1-ss(c,d,T)),B=[['h',Math.max(1-ss(.5,.95,T),0)],[1,G(.95,1.35,1.8,2.15)],[2,G(2.2,2.6,2.95,3.2)],['p',G(3.35,3.75,4.6,4.95)*Math.max(melt.v,0)],['s',G(5.1,5.5,6.35,6.7)*Math.max(melD.v,0)],['e',ss(6.9,7.5,T)]].filter(b=>b[1]>.004).sort((a,b)=>b[1]-a[1]),H=i=>{const b=B[i];if(!b)return[0,0,0,0];const q=boxes[b[0]],g=b[1];return[q[0],q[1],q[2]*mix(.18,1,g)*Math.min(1,g*5),q[3]*mix(.10,1,g)*Math.min(1,g*5)]};
  const fgh=G(2.2,2.7,2.95,3.25),h0=H(0),fz=tr.fs(T),fx=tr.x(T)+tr.fx(T)*tr.w(T)*1.2,fy=tr.y(T)+tr.h(T)-fz*(nar?1.32:1.30),h1=B[1]?H(1):fgh>.01?[fx,tr.y(T)-10,tr.w(T)*1.25*fgh,tr.h(T)*1.02*fgh]:[0,0,0,0];
  const act=[[lh,'#h1'],[l1,'#t1'],[l2,'#t2'],[lp,'#pg'],[ls,'#sc'],[le,'#end']].map(([l,s])=>[l,tx(s)]).filter(a=>a[1]>.003).sort((a,b)=>b[1]-a[1]),A=act[0]||[lh,0],Bb=act[1]||[lh,0],pg=tr.pg(T);
  scene.bind();gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);P_.use().t('uA',0,A[0].tex).t('uB',1,Bb[0].tex).f('uAa',A[1]).f('uBa',Bb[1]).f('uCss',vw,vh).f('uD',tr.x(T),tr.y(T),tr.w(T),tr.h(T)).f('uF',fx,fy,fz,0).f('uH0',...h0).f('uH1',...h1).f('uTint',tint[0].v,tint[1].v,tint[2].v).f('uTm',time).f('uRib',nar?30:Math.max(44,vw/26)).f('uSh',sh+ptr.x*16).f('uSoft',tr.so(T)).f('uFo',cl(tr.fo(T))).f('uPage',cl(pg)).f('uTn',Tn.v).f('uSpill',1-cl(pg)).f('uAmp',1).f('uRd',nar?62:190).f('uFc',nar?1:0).f('uPw',ss(0,1.4,time+(RM?9:0))).f('uPt',ptr.x,ptr.y);tri();scene.resolve()}});
