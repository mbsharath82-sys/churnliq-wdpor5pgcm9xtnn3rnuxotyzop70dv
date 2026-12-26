def sub(p,L):
    s=open(p).read()
    for a,b in L:
        assert s.count(a)==1,(p,s.count(a),a[:80]); s=s.replace(a,b)
    open(p,'w').write(s)
sub('route.js',[
 # lots: four to a block, some blocks one big building
 ("const CELL=1.6,GX=34,GZ=34,OX=-17,OZ=-17;","const CELL=1.6,LOT=.8,GX=68,GZ=68,OX=-34,OZ=-34;"),
 ("[[-3,-14],[-3,-10],[1,-10],[1,-7],[5.3,-7]]","[[1,5],[1,-1],[4,-1],[4,-7],[5.3,-7]]"),
 ("[[15,-13],[15,-9],[11,-9],[11,-7],[7.7,-7]]","[[13,-1],[13,-4],[10,-4],[10,-7],[7.7,-7]]"),
 ("[[13,5],[13,1],[9,1],[9,-3],[6,-3],[6,-6.35]]","[[9,6],[9,2],[6,2],[6,-6.35]]"),
 ("ALT=[[13,1],[13,-5],[8,-5],[8,-7],[7.7,-7]]","ALT=[[9,2],[9,-2],[8,-2],[8,-7],[7.7,-7]]"),
 # trees become round
 ("vec2 xz=k+n*(rr-ins);float y=top<.5?0.:top<1.5?H-bv:H;if(top>2.5){xz=vec2(0.);}","vec2 xz=k+n*(rr-ins);float y=top<.5?0.:top<1.5?H-bv:H;if(top>2.5){xz=vec2(0.);}bool tree=aJ.z>1.5&&aJ.z<2.5;if(tree){float R=hf.x;xz=n*R*(top<.5?.62:top<1.5?1.:top<2.5?.70:0.);y=H*(top<.5?.12:top<1.5?.50:top<2.5?.86:1.);}"),
 ("vN=top>1.5?vec3","vN=tree?vec3(n.x,top<.5?-.5:top<1.5?.15:top<2.5?1.1:40.,n.y):top>1.5?vec3"),
 # city lookups
 ("ivec2 i=ivec2(floor(c/CE))+","ivec2 i=ivec2(floor(c/.8))+"),
 ("vec2 c0=floor(P/CE);for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 c=(c0+vec2(L.x>0.?float(x):-float(x),L.z>0.?float(y):-float(y))+.5)*CE;vec4 t=cellAt(c);if(t.z<.01||t.w>1.5)continue;","vec2 c0=floor(P/.8);for(int y=-1;y<=2;y++)for(int x=-1;x<=2;x++){vec2 c=(c0+vec2(L.x>0.?float(x):-float(x),L.z>0.?float(y):-float(y))+.5)*.8;vec4 t=cellAt(c);if(t.z<.01||t.w==2.||t.w==0.)continue;vec2 bc=(floor(c/CE)+.5)*CE;c=t.w>3.5?bc:bc+sign(c-bc)*.288;"),
 ("wa=smoothstep(w+aa,w-aa,abs(x));","wa=smoothstep(w+aa,w-aa,abs(x));"),
 ("water+.025*sin(P.y*3.+uTm*.8+sin(P.x*4.))","water+vec3(.05,.045,.03)*(smoothstep(.2,1.,sin(P.y*2.3+x*1.7+uTm*.5+1.6*sin(P.y*.9-x*2.1))*sin(P.y*1.7-x*2.9-uTm*.4+1.3*sin(x*2.+P.y*.6))))+vec3(-.03,-.02,0.)*smoothstep(.2,1.4,abs(x))*-1."),
 ("vec3 land=vec3(.925,.945,.955)","vec3 land=vec3(.900,.925,.942)"),
 ("vec3(.70,.785,.87),s*.92","vec3(.60,.71,.83),s*.95"),
 # clearer glass
 ("mix(vec3(.86,.94,.975),vec3(.80,.93,.965),vS.z)","mix(vec3(.72,.89,.97),vec3(.62,.86,.94),vS.z)"),
 ("clamp(.35+dn*.6,0.,1.));c=mix(c,tint,.16+.18*(1.-vL.z)*step(N.y,.6));","clamp(.25+dn*.75,0.,1.));c=mix(c,tint,.05+.10*(1.-vL.z)*step(N.y,.6));"),
 ("c*=.84+.24*dif+.05*N.y;","c*=.80+.27*dif+.06*N.y;"),
 ("let H=k==='any'?.42+h*.16:.25+Math.pow(h,2.4)*(2.7*Math.exp(-d*d*.012)+.75)","let H=k==='any'?.40:.22+Math.pow(h,2.6)*(3.1*Math.exp(-d*d*.011)+.62)"),
 ("const x=(i+OX+.5)*CELL,z=(j+OZ+.5)*CELL,d=","const x=(i+OX+.5)*LOT,z=(j+OZ+.5)*LOT,d="),
 ("h=hs(i+s,j-s*.7);","I=bigB(i>>1,j>>1)?i&~1:i,J=bigB(i>>1,j>>1)?j&~1:j,h=hs(I+s,J-s*.7);"),
 ("const h0=heights('any');for(let j=0;j<GZ;j++)for(let i=0;i<GX;i++){const bi=i+OX,bj=j+OZ,x=(bi+.5)*CELL,z=(bj+.5)*CELL,n=j*GX+i,rv=Math.abs(x-river(z)),land=bi===LM[0]&&bj===LM[1],park=!land&&(hs(i*3.3,j*1.7)>.9||(bi===4&&bj===-3)||(bi===3&&bj===-3)||(bi===-1&&bj===2)),wet=rv<3.1;",
  "for(let j=0;j<GZ;j++)for(let i=0;i<GX;i++){const bi=(i>>1)+OX/2,bj=(j>>1)+OZ/2,x=(bi+.5)*CELL,z=(bj+.5)*CELL,n=j*GX+i,rv=Math.abs(x-river(z)),land=bi===LM[0]&&bj===LM[1],park=!land&&(hs(bi*3.3+9,bj*1.7)>.92||(bi===4&&bj===-3)||(bi===-1&&bj===2)),wet=rv<3.1,big=land||bigB(i>>1,j>>1),one=!(i&1)&&!(j&1),ox=(i&1?1:-1)*.288,oz=(j&1?1:-1)*.288;"),
 ("let kind=wet?0:park?2:1,hf=.50+.10*hs(i,j+9);if(land)hf=.60;tex.set([wet||park?0:land?3.6:h0[n],wet||park?0:land?3.6:h0[n],kind===1?hf:0,kind],n*4);","let kind=wet?0:park?2:big?4:1,hf=big?.55:.262-.03*hs(i,j+9);tex.set([wet||park?0:LH,wet||park?0:LH,kind===1||kind===4?hf:0,kind],n*4);"),
 ("if(kind===1)L.push({n,x,z,hf,hz:hf,land,m:hs(i+4,j)});else if(kind===2||(wet&&rv>2.2&&rv<3.1)){const k=kind===2?7:2;","if(kind===1)L.push({n,x:x+ox,z:z+oz,hf,hz:hf,m:hs(i+4,j)});else if(kind===4){if(one)L.push({n,x,z,hf,hz:hf,land,m:hs(i+4,j)})}else if(one&&(kind===2||(wet&&rv>2.2&&rv<3.1))){const k=kind===2?11:4;"),
 ("hf:.10+.05*hs(q,i),hz:.10+.05*hs(q,i),h:.20+.14*hs(j,q)","hf:.09+.06*hs(q,i),hz:.09+.06*hs(q,i),h:.20+.13*hs(j,q)"),
 ("const land=b.land;inst[o]","const land=b.land;inst[o]"),
 ("inst[o+3]=land?3.6:","inst[o+3]=land?LH:"),("inst[o+4]=land?3.6:","inst[o+4]=land?LH:"),
 ("if(C.tex[n*4+3]===1&&!(n===(LM[1]-OZ)*GX+LM[0]-OX)){","const w=C.tex[n*4+3],bi=((n%GX)>>1)+OX/2,bj=((n/GX|0)>>1)+OZ/2;if((w===1||w===4)&&!(bi===LM[0]&&bj===LM[1])){"),
 ("const SEEDS=","const LH=3.9,bigB=(a,b)=>hs(a*2.3+1,b*5.1)>.70||(a+OX/2===LM[0]&&b+OZ/2===LM[1]);\nconst SEEDS="),
 ("want=T>3.2?who:'any'","want=T>3.2||T<.55?who:'any'"),
 ("$('#who')._set(want);","$('#who')._set(T>3.2?who:'any');"),
 # directions panel height, picker under it
 ("$('#who').style.top=$('#deals').style.top=n?'':20+$('#dir').offsetHeight+14+'px';","{const d=$('#dir');d._b=d.offsetHeight-$$('p',$('#dir ol')).reduce((s,p)=>s+p.offsetHeight,0);$('#who').style.top=$('#deals').style.top=n?'':'20px'}"),
 ("p.style.opacity=v*v}else","p.style.opacity=v*v;p._n=p._h*v}else"),
 ("  cam=(()=>{","  if(!nar){const d=$('#dir'),h=d._b+$$S2.reduce((s,p)=>s+(p._n||0),0);d._e.h=h;$('#who')._e.oy=$('#deals')._e.oy=h+14}else $('#who')._e.oy=$('#deals')._e.oy=0;\n  cam=(()=>{"),
 ("const steps=()=>$$('#dir li');","const steps=()=>$$('#dir li'),$$S2=$$('#dir li p');"),
 # deals camera and pins
 ("[5.2,L[0]+1,L[1]+3,0,n?40:26,-.42,.92,n?0:-.02,n?.46:.02],[5.9,L[0]+2.2,L[1]+4.4,0,n?37:23,-.30,.86,n?0:-.02,n?.46:.02],[6.5,L[0]+2,L[1]+4,0,n?37:23,-.22,.86,n?0:-.02,n?.46:.02]","[5.2,L[0],L[1]+5.4,0,n?37:26,-.10,.98,n?0:-.06,n?.42:0],[5.9,L[0],L[1]+5.4,0,n?33:23,-.02,.92,n?0:-.06,n?.42:0],[6.5,L[0],L[1]+5.4,0,n?33:23,.05,.92,n?0:-.06,n?.42:0]"),
 ("[['nora',DEALS.nora[2]],['priya',DEALS.priya[1]],['theo',DEALS.theo[1]]]","[['nora',[2.6,-1]],['priya',[10,-5.4]],['theo',[6,1.2]]]"),
 ("s[0]<(nar?vw-90:vw-500)&&s[1]>(nar?200:130)&&s[1]<vh*(nar?.5:.86)?1:0;e.s=k===deal?1.06:.94})","s[0]<(nar?vw-90:vw-560)&&s[1]>(nar?200:130)&&s[1]<vh*(nar?.5:.86)?1:0;e.s=k===deal?1.06:.94});\n  {const e=$('#puck')._e,p=along(SM,tr.prog(T)),s=cam.at([p[0],.12,p[1]]);e.ox=cl(s[0],nar?70:470,vw-80);e.oy=cl(s[1],nar?300:150,vh-90);if(e.kp===undefined)e.kp=1}"),
])
sub('route.html',[('<article class="el g site" id="site"','<p class="el g pin" id="puck" data-t=".8 1.15 2.85 3.1" data-y="10"><i></i><span>Nora’s link</span></p>\n<article class="el g site" id="site"')])
sub('route.css',[(".pin{left:0;",".pin i{width:12px;height:12px;border-radius:50%;background:#0a7aff;box-shadow:0 0 0 3px #fff}\n#puck{padding-left:14px;gap:11px;margin:-74px 0 0 -52px}\n.pin{left:0;"),
 ("#p","#p") if False else ("#cap2{left:440px;right:40px;bottom:92px;width:max-content}\n","")])
