# Adds four things to the page that already has "try your own prospect": a link on the first screen, links that arrive
# filled in, a different Scout story for each kind of business, and a personal ending. Always starts from the saved copy.
import pathlib
D=pathlib.Path(__file__).resolve().parent;s=(D/'index-try-your-own.html').read_text()
def sub(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
# ---------- 1. the first screen points to the form ----------
sub('<a class="solid cta live sc" href="#access">Request early access</a></div>','<a class="solid cta live sc" href="#access">Request early access</a>\n  <p class="try sc"><span data-b="t1"></span> <a class="live" id="try" href="#email" data-b="t2">Or try it with your own prospect</a></p></div>')
sub('.lnk{appearance:none','.try{margin:12px auto 0;max-width:46em;font-size:16px;line-height:1.4;color:#fff;text-wrap:balance}.try a{display:inline-block;padding:3px 0;font-weight:600;color:#fff;text-decoration:underline;text-decoration-color:rgba(255,255,255,.5);text-underline-offset:4px}.try a:hover{text-decoration-color:#fff}\n.lnk{appearance:none')
sub('.lk .solid.cta{margin-top:16px}','.lk .solid.cta{margin-top:16px}.try{margin-top:9px;font-size:15px;max-width:22em}')
sub('.lk .solid.cta{margin-top:12px;height:44px}.lock{gap:8px;bottom:18px}','.lk .solid.cta{margin-top:12px;height:44px}.try{margin-top:5px;font-size:15px}.lock{gap:8px;bottom:18px}')
sub('.lk .solid.cta{margin-top:12px;height:44px}\n','.lk .solid.cta{margin-top:10px;height:42px}.try{margin-top:3px;font-size:13px;line-height:1.3}.try a{padding:1px 0}\n')
# ---------- 4. the last screen says their name ----------
sub('<h2>Send them somewhere that knows them.</h2>','<h2><span data-b="e1">Send</span> <span data-b="e2">them</span> somewhere that knows them.</h2>')
# ---------- 3. one Scout story for each kind of business. All of it is sample data. ----------
sub("let mineOn=false;\n","""const STORY={
  other:f=>({quiet:14,why:'Still interested. Stuck on price.',pressure:'Price',level:4,crm:[-21,-18,-14],site:[-14,-11,-8,-5,-3,-1],
    ev:[['crm','No reply since your email 14 days ago'],['crm','Close date moved once'],['site','Pricing page opened three times this week'],['site','Booking calendar never opened']],
    doit:`Send ${f} a smaller plan today.`,when:'While the pricing page is still fresh.',note:`Hi ${f}, if the full plan is a lot to start with, we could begin with one team. Here is what that costs.`}),
  software:f=>({quiet:13,why:'Wants to switch. Tied to a contract.',pressure:'Contract',level:4,crm:[-20,-17,-13],site:[-13,-9,-7,-4,-2,-1],
    ev:[['crm','No reply since your email 13 days ago'],['crm','Call notes mention another contract'],['site','Switching guide opened three times this week'],['site','Read “Can I bring my data?” twice']],
    doit:`Offer ${f} a later start date.`,when:'While the switching guide is still fresh.',note:`Hi ${f}, if your current contract is the hold-up, we can agree everything now and start the day it ends. Would that help?`}),
  agency:f=>({quiet:11,why:'Likes it. Unsure it fits client work.',pressure:'Fit',level:3,crm:[-21,-16,-14,-11],site:[-11,-8,-6,-3,-1],
    ev:[['crm','No reply since your email 11 days ago'],['crm','Asked about billing by client'],['site','Client billing page opened four times'],['site','Setup guide left at step one']],
    doit:`Show ${f} one client, set up.`,when:'This week, while the client page is fresh.',note:`Hi ${f}, shall I set up one of your clients as an example? Ten minutes on a call and you’d see how their costs come through.`}),
  health:f=>({quiet:12,why:'Sold on it. Waiting for approval.',pressure:'Approval',level:5,crm:[-20,-17,-15,-12],site:[-12,-8,-7,-5,-3,-1],
    ev:[['crm','No reply since your email 12 days ago'],['crm','Only one contact on the deal'],['site','Security page opened five times'],['site','Setup guide read twice this week']],
    doit:`Offer ${f} a security call.`,when:'This week, while they’re still checking.',note:`Hi ${f}, would it help if I answered the security questions directly? Happy to do 20 minutes with whoever signs that off.`}),
  retail:f=>({quiet:16,why:'Wants it. Too busy to start.',pressure:'Timing',level:3,crm:[-21,-19,-16],site:[-16,-12,-7,-4,-1],
    ev:[['crm','No reply since your email 16 days ago'],['crm','Follow-up call moved twice'],['site','Setup guide opened, left at step two'],['site','Read “How long does it take?” three times']],
    doit:`Offer to set it up for ${f}.`,when:'Today, while the setup guide is fresh.',note:`Hi ${f}, setup is the part nobody has time for. Send me one week of supplier bills and we’ll do the first part for you.`}),
  freight:f=>({quiet:15,why:'Keen. Worried about the drivers.',pressure:'Rollout',level:4,crm:[-21,-18,-15],site:[-15,-10,-8,-5,-2,-1],
    ev:[['crm','No reply since your email 15 days ago'],['crm','Call notes mention getting drivers on board'],['site','Driver guide opened four times this week'],['site','Booking calendar never opened']],
    doit:`Offer ${f} a trial at one depot.`,when:'While the driver guide is still fresh.',note:`Hi ${f}, if getting every driver on board is the worry, we could start at one depot and leave the rest as they are.`}),
  build:f=>({quiet:15,why:'Wants it. The budget isn’t agreed.',pressure:'Budget',level:4,crm:[-20,-18,-15],site:[-15,-13,-9,-6,-3,-1],
    ev:[['crm','No reply since your email 15 days ago'],['crm','Close date moved twice'],['site','Pricing page opened four times this week'],['site','Read “Can I pay per site?” twice']],
    doit:`Offer ${f} one site to start.`,when:'This week, while the pricing page is fresh.',note:`Hi ${f}, if the full budget isn’t agreed yet, we can begin with one site and add the others later. Here is what that costs.`})
};
let mineOn=false,via=false,gotN=false,gotC=false; // via: the names came from the link. gotN, gotC: which of the two are really theirs
""")
i=s.index("    deal:{amt:'$15,000',stage:'Proposal',state:'red',quiet:14,why:'Still interested.");j=s.index("PEOPLE.you=prospect('Alex','Acme','other');",i)
s=s[:i]+"    deal:{amt:'$15,000',stage:'Proposal',state:'red',...(STORY[kind]||STORY.other)(first)}};\n}\n"+s[j:]
# the sample address ends on a whole word
sub("slug=[...co.toLowerCase().normalize('NFKD').replace(/[^\\p{L}\\p{N}]/gu,'')].slice(0,14).join('')||'them'","slug=co.toLowerCase().normalize('NFKD').replace(/[^\\p{L}\\p{N}\\s-]/gu,'').split(/[\\s-]+/).filter(Boolean).reduce((a,w)=>!a?[...w].slice(0,14).join(''):a.length+w.length<=14?a+w:a,'')||'them'")
# ---------- words that depend on where the prospect came from ----------
sub("  const p=PEOPLE[who],y=who==='you',m={","""  const p=PEOPLE[who],y=who==='you',l=y&&via,src=!y?'':l?`${gotN&&gotC?'The names':gotN?'The name':'The company'} came from the link. The rest is a sample.`:'You typed the name. The rest is a sample.';
  const m={t1:!l?'':gotN&&gotC?`${p.first}, the link you clicked filled this page in for ${p.co}.`:`The link you clicked filled this page in for ${gotN?p.first:p.co}.`,t2:l?'See how it works':mineOn?'Change your prospect':'Or try it with your own prospect',
    e1:l&&gotN?p.first+', send':'Send',e2:l?'your prospects':!y?'them':gotN?p.first:p.co,""")
sub("s1:y?'You typed the name. The rest is a sample.':'Sample prospect'","s1:src||'Sample prospect'")
sub("s2:y?'You typed the name. The rest is a sample.':'Pick a sample","s2:src||'Pick a sample")
# ---------- 2. a link that arrives already filled in ----------
sub("/* ---------- try it with your own prospect. What is typed lives in this page's memory and nowhere else. ---------- */","""/* ---------- a link that arrives already filled in ----------
   yoursite.com/#name=Priya&for=Northwind+Labs&type=software
   Any of the three can be left out. After # the names stay in the visitor's browser and never reach a server or its logs; ?for= works too.
   type is one of: software, agency, healthcare, retail, logistics, construction, other. */
function fromLink(){
  const out={},re=/(?:^|&)(name|for|type)=(.*?)(?=&[\\w.-]+=|&*$)/g;let m;
  for(const q of [location.search.slice(1),location.hash.slice(1)])while(m=re.exec(q))out[m[1]]=m[2].replace(/\\+/g,' ').replace(/(?:%[0-9a-f]{2})+/gi,x=>{try{return decodeURIComponent(x);}catch(_){return x;}});
  return out;
}

/* ---------- try it with your own prospect. What is typed lives in this page's memory and nowhere else. ---------- */""")
sub("tidy=(e,n)=>[...e.value.replace(/\\s+/g,' ').trim()]","tidy=(e,n)=>[...e.value.replace(/\\s+/g,' ').replace(/\\p{C}/gu,'').trim()]")
sub("mineOn=!!(n||c);if(mineOn){","mineOn=!!(n||c);gotN=!!n;gotC=!!c;if(mineOn){")
sub("  const go=()=>{read();","  const go=()=>{via=false;read();")
sub("  $('#edit').addEventListener('click',()=>editMine());\n","""  $('#edit').addEventListener('click',()=>editMine());
  $('#try').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();editMine(via&&who==='you'?'#mine .solid':'#mf');});
  const arrive=()=>{const l=fromLink();if(!l.name&&!l.for)return;const t=(l.type||'').trim().toLowerCase(),o=[...k.options].find(o=>o.value===t||o.text.toLowerCase()===t);
    const whole=(v,n)=>{v=String(v||'').replace(/\\p{C}/gu,'').replace(/\\s+/g,' ').trim();if([...v].length<=n)return v;const c=[...v].slice(0,n+1).join(''),i=Math.max(c.lastIndexOf(' '),c.lastIndexOf('-'));return (i>2?c.slice(0,i):[...v].slice(0,n).join('')).replace(/[\\s&,-]+$/,'');}; // a long name ends on a whole word
    a.value=whole(l.name,16);b.value=whole(l.for,28);k.value=o?o.value:'other';via=true;read();if(!mineOn)via=false;if(mineHook){mineHook.type();settle();}else if(!gl)drawBrief();};
  arrive();addEventListener('hashchange',arrive);
""")
sub("function editMine(){","function editMine(to='#mf'){");sub("$('#mf').focus({preventScroll:true}),mineHook","$(to).focus({preventScroll:true}),mineHook")
(D.parents[2]/'index.html').write_text(s);print(len(s))
