# Adds "try it with your own prospect" to the approved Lock Screen page. Always starts from the approved copy.
import pathlib
D=pathlib.Path(__file__).resolve().parent;s=(D/'index-approved.html').read_text()
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
# ---------- the form, beside the email ----------
sub('''<section class="beat" id="email" style="--h:150"><div class="pin"><div class="cap left">
  <h2>One email leaves.</h2><p class="lede sc">Inside is a tracked link, made for one person.</p><p class="sample sc">Sample prospect</p></div></div></section>''','''<section class="beat" id="email" style="--h:170"><div class="pin"><div class="mailcol"><div class="cap left">
  <h2>One email leaves.</h2><p class="lede sc">Inside is a tracked link, made for one person.</p><p class="sample sc" data-b="s1">Sample prospect</p></div>
  <form class="mine pane ride live" id="mine" autocomplete="off" novalidate><p><b>Try <span class="lg">it with </span>your own prospect.</b> Nothing <span class="lg">you type </span>is sent or saved.</p>
    <label><span>First name</span><input id="mf" type="text" maxlength="16" autocomplete="off" autocapitalize="words" spellcheck="false"></label><label><span>Company</span><input id="mc" type="text" maxlength="28" autocomplete="off" autocapitalize="words" spellcheck="false"></label>
    <label class="wd"><span>What they do</span><select id="mi"><option value="other">Other</option><option value="software">Software</option><option value="agency">Agency</option><option value="health">Healthcare</option><option value="retail">Retail</option><option value="freight">Logistics</option><option value="build">Construction</option></select></label>
    <button class="solid" type="submit" data-b="watch">Watch Maya click</button></form></div></div></section>''')
sub('<p class="sample sc">Pick a sample prospect, or Anyone for your normal page.</p>','<p class="sample sc"><span data-b="s2"></span> <button class="lnk live" type="button" id="edit" data-b="s4"></button></p>')
sub('<p class="sample sc">Sample deals</p>','<p class="sample sc" data-b="s3">Sample deals</p>')
sub('''<small>Ines</small></button>
''','''<small>Ines</small></button>
  <button type="button" data-p="you" aria-pressed="false"><i class="gh" id="youi">+</i><small id="youn">Yours</small></button>
''')
sub('<b>Fernhill Freight</b><time>now</time><span>Maya opened the page you sent.</span></a>','<b data-b="co">Fernhill Freight</b><time>now</time><span><span data-b="first">Maya</span> opened the page you sent.</span></a>')
sub('<b>Your page changed for Maya</b>','<b>Your page changed for <span data-b="first">Maya</span></b>')
for a in ('.ask label{position','.ask label span{position','.ask input,.ask select{width','.ask option{color','.ask select{background-image'):
    sub(a,a.replace('.ask ',':is(.ask,.mine) '))
sub('/* choose who clicked','''.mailcol{position:absolute;left:var(--gut);top:50%;transform:translateY(-50%);width:min(29vw,410px);display:flex;flex-direction:column;gap:22px}.js .mailcol .cap.left{position:static;margin:0;width:auto}
.mine{display:grid;grid-template-columns:1fr 1fr;gap:9px;padding:17px 16px 16px;border-radius:30px}.mine p{grid-column:1/-1;font-size:14.5px;line-height:1.4;color:var(--pm);padding:0 6px 3px}.mine p b{color:var(--pi);font-weight:600}.mine .wd,.mine .solid{grid-column:1/-1}
.mine .solid{height:48px;font-size:16px;padding:0 16px;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;display:block}
.lnk{appearance:none;border:0;background:none;padding:2px 0;font-weight:600;color:var(--mint);cursor:pointer}.lnk:hover{text-decoration:underline;text-underline-offset:3px}
.note{grid-template-columns:42px minmax(0,1fr) auto!important}.note b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.people small{max-width:70px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.people #youi{font-size:25px;font-weight:400}.people #youi.set{font-size:18px;font-weight:600;color:#10202C;background:linear-gradient(#F4F9FA,#C9D6DC)}
.sh b{max-width:60%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rules dd,.why,.now,.spot .r p{overflow-wrap:anywhere}

.sample{text-wrap:balance}

/* choose who clicked''')
sub('.people button{width:66px}.people i{width:48px;height:48px}','.people button{width:56px}.people small{max-width:54px}.people i{width:46px;height:46px}\n  .mailcol{display:contents}.js .mailcol .cap.left{position:absolute}.mine{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));grid-template-columns:1fr 1fr;padding:13px 12px 12px;gap:8px}.mine .wd,.mine .solid{grid-column:auto}.mine .solid{height:50px;font-size:15px;padding:0 10px}.mine p{font-size:14px}')
sub('.lock .note:nth-child(n+2){display:none}','.lock .note:nth-child(n+2){display:none}.mine{row-gap:6px;padding-top:9px}.mine p{font-size:12.5px;line-height:1.3;padding:0 4px;text-align:center;white-space:nowrap}.mine .lg{display:none}')
sub('.people{left:calc(var(--gut) + 160px);','.mailcol{display:contents}.js .mailcol .cap.left{position:absolute;width:36vw}.mine{position:absolute;left:var(--gut);bottom:8px;width:39vw;padding:9px;gap:7px;border-radius:26px}.mine p{font-size:12px;line-height:1.3;padding:0 4px;text-align:center;white-space:nowrap}.mine .lg{display:none}.mine .wd,.mine .solid{grid-column:auto}.mine .solid{height:46px;font-size:14px;padding:0 8px}.mine :is(input,select){height:46px}\n  .people{left:calc(var(--gut) + 190px);')
sub('.people button{width:58px;gap:6px}','.people button{width:56px;gap:6px}.people small{max-width:54px}')
sub('.flow .rulecol{display:contents}.flow .rulecol>*{','.flow :is(.rulecol,.mailcol){display:contents}.flow :is(.rulecol,.mailcol)>*{')
# the small phone type size used by the note icons still applies
sub('.note{font-size:13px;padding:7px 12px 7px 10px;grid-template-columns:36px 1fr auto;','.note{font-size:13px;padding:7px 12px 7px 10px;grid-template-columns:36px minmax(0,1fr) auto!important;')
# ---------- a prospect made from what the visitor types ----------
sub("const OTHERS = {","""/* What the sample invoicing company would show each kind of business. {co} is whatever the visitor typed. */
const KINDS={
  other:['Every invoice at {co}, approved in one place.','Send each bill to the right person, see what’s stuck, and stop asking who has it.','See how it works','One place for approvals','Tom','Shows you round in one call'],
  software:['Software bills at {co}, approved before they renew.','See every subscription, who owns it and when it renews. Keep the ones you still use.','See the renewals view','Software renewals','Tom','Works with software teams'],
  agency:['Client costs at {co}, approved before you bill.','Match every supplier invoice to its client and job, so nothing is missed when you invoice.','See it by client','Costs by client','Tom','Works with agencies'],
  health:['Clinic bills at {co}, approved in one place.','Send each invoice to the right practice manager, and see what’s stuck and where.','See the clinic view','Approvals by clinic','Priya','Works with healthcare teams'],
  retail:['Supplier bills at {co}, matched to every delivery.','Check each invoice against what arrived, and only look at the ones that don’t match.','See it with supplier bills','Supplier deliveries','Tom','Works with retail teams'],
  freight:['Carrier bills at {co}, approved before the truck is back.','Match each bill to its delivery note and stop chasing drivers for paperwork.','See it with carrier bills','Carrier paperwork','Tom','Works with logistics teams'],
  build:['Site bills at {co}, approved from the site.','Site managers approve what arrived from their phone, and the office sees it straight away.','See the site view','Approvals on site','Tom','Works with construction teams']
};
let mineOn=false;
function prospect(first,co,kind){
  const k=KINDS[kind]||KINDS.other,h=k[0].replace('{co}',co),slug=[...co.toLowerCase().normalize('NFKD').replace(/[^\\p{L}\\p{N}]/gu,'')].slice(0,14).join('')||'them',ini=([...first][0]||'')+([...co][0]||'');
  return {first,name:first,co,slug,ini:ini.toUpperCase(),subject:'Invoices at '+co,mail:[`I’ve been thinking about how invoices get approved at ${co}.`,'I put together a page on how that could look for your team. Two minutes, no form.'],
    eyebrow:'For '+co,h,p:k[1],cta:k[2],cal:'20 minutes with '+k[4],calSub:k[5],day:17,slots:['Thu 10:00','Thu 14:30','Fri 09:15'],rows:[['Headline',h],['Copy',k[3]],['Call to action',k[2]],['Calendar',k[4]+', 20 minutes']],
    deal:{amt:'$15,000',stage:'Proposal',state:'red',quiet:14,why:'Still interested. Stuck on price.',pressure:'Price',level:4,crm:[-21,-18,-14],site:[-14,-11,-8,-5,-3,-1],
      ev:[['crm','No reply since your email 14 days ago'],['crm','Close date moved once'],['site','Pricing page opened three times this week'],['site','Booking calendar never opened']],
      doit:`Send ${first} a smaller plan today.`,when:'While the pricing page is still fresh.',note:`Hi ${first}, if the full plan is a lot to start with, we could begin with one team. Here is what that costs.`}};
}
PEOPLE.you=prospect('Alex','Acme','other');
const OTHERS = {""")
# artwork copes with any name
sub("function icon(c,k,x,y,s,col,lw){","""function fit(c,s,px,maxW,maxL,ls){let f=px;while(f>20){const font=`700 ${f}px `+FU,L=lines(c,s,font,maxW,ls*f/px);c.font=font;if(L.length<=maxL&&L.every(l=>c.measureText(l).width+ls*f/px*l.length<=maxW+2))break;f-=2;}return f;} // a long company name makes the headline smaller, never cut off
function cut(c,s,font,maxW){c.font=font;if(c.measureText(s).width<=maxW)return s;let a=[...s];while(a.length>1&&c.measureText(a.join('')+'…').width>maxW)a.pop();return a.join('').trim()+'…';}
function icon(c,k,x,y,s,col,lw){""")
sub("para(c,h,x,nar?204:246,(nar?'700 48px ':'700 60px ')+FU,hc,nar?564:640,nar?52:63,nar?-1.7:-2.2);","const b0=nar?48:60,mw=nar?564:640,l0=nar?-1.7:-2.2,fs=fit(c,h,b0,mw,3,l0),z=fs/b0;para(c,h,x,(nar?204:246)-(1-z)*b0*.3,`700 ${fs}px `+FU,hc,mw,(nar?52:63)*z,l0*z);")
sub("para(c,g?'The all-in-one platform for modern teams.':v[0],61,228,'700 74px '+FU,g?'#A9A9B0':C.ink,570,78,-2.8);","const hh=g?'The all-in-one platform for modern teams.':v[0],fs=fit(c,hh,74,570,4,-2.8),z=fs/74;para(c,hh,61,228-(1-z)*22,`700 ${fs}px `+FU,g?'#A9A9B0':C.ink,570,78*z,-2.8*z);")
sub("T_(c,d[0],17,33,'600 20px '+FU,C.ink,{ls:-.55});","T_(c,cut(c,d[0],'600 20px '+FU,226),17,33,'600 20px '+FU,C.ink,{ls:-.55});")
sub("T_(c,g?'Welcome':v[1],64,142,","T_(c,g?'Welcome':cut(c,v[1],'600 27px '+FU,570),64,142,")
# text from the visitor is always treated as text, never as markup
sub("let typedN=-1;","const esc=v=>String(v).replace(/[&<>\"]/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[k]));\nlet typedN=-1;")
sub("innerHTML=`${s.slice(0,n)}<i","innerHTML=`${esc(s.slice(0,n))}<i");sub('<span class="ghost">${s.slice(n)}</span>','<span class="ghost">${esc(s.slice(n))}</span>')
sub("<dt>${r[0]}</dt><dd>${r[1]}</dd>","<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>")
sub("`<p>Sample page, for ${p.co}. Headline: ${p.h} Copy: ${p.p} Button: ${p.cta}.","`<p>Sample page, for ${esc(p.co)}. Headline: ${esc(p.h)} Copy: ${p.p} Button: ${p.cta}.")
sub('aria-label="${d.co}, last three weeks.','aria-label="${esc(d.co)}, last three weeks.')
sub('<p class="sh"><b>${d.co}</b>','<p class="sh"><b>${esc(d.co)}</b>')
sub('<p class="now step">${d.doit}<small>','<p class="now step">${esc(d.doit)}<small>')
sub("m={first:p.first,co:p.co,","y=who==='you',m={watch:`Watch ${(mineOn?PEOPLE.you:p).first} click`,s1:y?'You typed the name. The rest is a sample.':'Sample prospect',s2:y?'You typed the name. The rest is a sample.':'Pick a sample prospect, or Anyone for your normal page.',s4:mineOn?'Change your prospect':'Use your own prospect',s3:y?`Sample deals. None of this is real data about ${p.co}.`:'Sample deals',first:p.first,co:p.co,")
sub("  $$('#people [data-p]').forEach(b=>b.setAttribute(","  {const i=$('#youi');i.textContent=mineOn?PEOPLE.you.ini:'+';i.classList.toggle('set',mineOn);$('#youn').textContent=mineOn?PEOPLE.you.first:'Yours';}\n  $$('#people [data-p]').forEach(b=>b.setAttribute(")
# ---------- typing: the email changes with every letter, the bigger pictures catch up when you pause ----------
sub("/* ---------- early access ---------- */","""/* ---------- try it with your own prospect. What is typed lives in this page's memory and nowhere else. ---------- */
let mineHook=null; // filled in by the film: {type,settle,watch,edit}
function wireMine(){
  const f=$('#mine'),a=$('#mf'),b=$('#mc'),k=$('#mi'),tidy=(e,n)=>[...e.value.replace(/\\s+/g,' ').trim()].slice(0,n).join('');let tm=0;
  const read=()=>{let n=tidy(a,16);const c=tidy(b,28);if(n&&n===n.toLowerCase())n=n[0].toUpperCase()+n.slice(1);mineOn=!!(n||c);if(mineOn){PEOPLE.you=prospect(n||'Alex',c||'Acme',k.value);who='you';}else if(who==='you')who='maya';anyone=false;health='red';bind();};
  const settle=()=>{clearTimeout(tm);tm=0;if(mineHook)mineHook.settle();else drawBrief();};
  const go=()=>{read();if(mineHook)mineHook.type();clearTimeout(tm);tm=setTimeout(settle,320);};
  a.addEventListener('input',go);b.addEventListener('input',go);k.addEventListener('change',()=>{if(mineOn||a.value||b.value)go();});
  f.addEventListener('submit',e=>{e.preventDefault();if(mineOn){read();if(mineHook)mineHook.type();settle();}if(document.activeElement)document.activeElement.blur();if(mineHook)mineHook.watch();else $('#turn').scrollIntoView({behavior:rmq.matches?'auto':'smooth'});});
  $('#edit').addEventListener('click',()=>editMine());
}
function editMine(){if(mineHook)mineHook.edit();else $('#mine').scrollIntoView({block:'center'});setTimeout(()=>$('#mf').focus({preventScroll:true}),mineHook?1000:50);}

/* ---------- early access ---------- */""")
sub("drawBrief();flowUI();return wireForm();}","drawBrief();flowUI();wireMine();return wireForm();}")
sub("root.classList.toggle('solidglass',RT);wireForm();","root.classList.toggle('solidglass',RT);wireForm();wireMine();")
sub("b.onclick=()=>{anyone=b.dataset.p==='anyone';","b.onclick=()=>{if(b.dataset.p==='you'&&!mineOn)return editMine();anyone=b.dataset.p==='anyone';")
sub("function pick(p,el){","function pick(p,el){\n  if(p==='you'&&!mineOn)return editMine();")
# ---------- and every scene after it follows ----------
sub("const cc=mk(2048,1280)","const cc=mk(2048,1536)");sub("/1280,(cx+1)/4-.001,1-cy*256/1280]","/1536,(cx+1)/4-.001,1-cy*256/1536]")
sub("(fresh?16:13)+Object.keys(PEOPLE).indexOf(who)","(fresh?13+Object.keys(PEOPLE).length:13)+Object.keys(PEOPLE).indexOf(who)")
i=s.index("  const L=nar?SITE.nar:SITE.wide,s=nar?2:Math.min(2,");j=s.index("  const co=mk(512,512)",i)
s=s[:i]+"""  draw('generic',null);for(const k in PEOPLE)if(k!=='you'||mineOn)draw(k,PEOPLE[k]);draw('app');paintCards();
"""+s[j:]
sub("function paint(){","""let pcv=null;
function draw(k,P){const L=nar?SITE.nar:SITE.wide,s=nar?2:Math.min(2,Math.max(1.5,dpr)),w=Math.round(L.W*s),h=Math.round(L.H*s);if(!pcv||pcv.width!==w||pcv.height!==h)pcv=mk(w,h);const c=pcv.getContext('2d');c.setTransform(s,0,0,s,0,0);k==='app'?app(c,nar):site(c,P,nar);pageTex[k]=texFrom(pcv,{tex:pageTex[k]});}
function paintCards(){const cc=mk(2048,1536),x=cc.getContext('2d'),all=[...CARDS,...Object.values(PEOPLE).map(p=>[p.co,p.deal.amt,`${p.deal.quiet} days quiet`,'r']),...Object.values(PEOPLE).map(p=>[p.co,p.deal.amt,'Opened your page','g'])],A=nar?APP.nar:APP.wide,chh=512*A.ch/A.cw;all.forEach((d,i)=>card(x,(i%4)*512,Math.floor(i/4)*256,512,chh,d[0]==='*'?all[13]:d));cardTex=texFrom(cc,{tex:cardTex});}
function paintSea(){const w=vw0<700?512:1024,h=w*640/1024,c=mk(w,h),z=c.getContext('2d');z.setTransform(w/1024,0,0,w/1024,0,0);G.activeTexture(G.TEXTURE0);G.bindTexture(G.TEXTURE_2D_ARRAY,seaTex);G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,true);for(const i of [3,5,8]){seaPage(z,mineOn?[PEOPLE.you.h,PEOPLE.you.eyebrow]:SEA_PAGES[i-1]);G.texSubImage3D(G.TEXTURE_2D_ARRAY,0,0,0,i,w,h,1,G.RGBA,G.UNSIGNED_BYTE,c);}G.generateMipmap(G.TEXTURE_2D_ARRAY);} // their page joins the ones that light up at the end
function paint(){""")
sub("  const co=mk(512,512),z0=","  const A=nar?APP.nar:APP.wide,co=mk(512,512),z0=")
sub("const sw=vw<700?512:1024,sh=","vw0=vw;const sw=vw<700?512:1024,sh=");sub("let pcv=null;","let pcv=null,vw0=0;")
sub("/* ---------- start: draw every kind of scene once","""/* ---------- their own prospect ---------- */
let owed=false;
function settleMine(){owed=false;if(mineOn)draw('you',PEOPLE.you);paintCards();paintSea();paintMail();drawBrief();placeTabs();measurePanes();dirty=2;}
mineHook={
  type(){paintMail();owed=true;dirty=2;},settle(){if(owed)settleMine();},edit(){goTo('email');},
  watch(){ // the film plays itself from the email to the finished page. Any scroll or touch takes over.
    if(RM){goTo('turn');return;}const n=++trip,y0=scrollY,y1=tops[4]+hs[4]*.44,D=clamp((y1-y0)/innerHeight*1750,1500,7200),t0=performance.now(),go=m=>{if(n!==trip)return;const u=clamp((m-t0)/D),e=u-Math.sin(u*2*PI)/(2*PI)*.72;scrollTo({top:lerp(y0,y1,e),behavior:'instant'});if(u<1)requestAnimationFrame(go);else{beats[4].tabIndex=-1;beats[4].focus({preventScroll:true});}};requestAnimationFrame(go);}
};

/* ---------- start: draw every kind of scene once""")
sub("  setMatrices();skyAt();\n  if(flight)","  if(owed&&T>2.94)settleMine();setMatrices();skyAt();\n  if(flight)") if s.count("  setMatrices();skyAt();\n  if(flight)") else sub("dt*.80);setMatrices();skyAt();","dt*.80);if(owed&&T>2.94)settleMine();setMatrices();skyAt();")
sub("const token=$('#token'),","const mineP=$('#mine'),token=$('#token'),")
sub(",key:'link'};\n  }",",key:'link'};if(T>2&&T<2.985&&(vhIn(2)>40||RM))a[1]=pane(mineP,'mine',{fr:13,bev:22,lift:22,k:26,tint:[...DK,.46]});\n  }") if s.count(",key:'link'};\n  }") else sub("key:'link'};","key:'link'};if(T>2&&T<2.985&&(vhIn(2)>40||RM))a[1]=pane(mineP,'mine',{fr:13,bev:22,lift:22,k:26,tint:[...DK,.46]});")
sub("[2.1,lens(m0,nar?.60:.53,1,dm)],[2.95,lens(m0,nar?.60:.53,1,dm*.95)]","[2.1,lens(m0,nar?.50:.53,1,dm)],[2.95,lens(m0,nar?.50:.53,1,dm*.95)]")
(D.parents[2]/'index.html').write_text(s);print(len(s))
