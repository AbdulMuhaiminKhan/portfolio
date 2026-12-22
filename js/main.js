(function(){
"use strict";
function vizHTML(v){
  if(v.t==="bars") return `<div class="viz" role="img" aria-label="${esc(v.cap)}: ${esc(v.b.map(b=>b[0]+" "+b[3]).join(", "))}"><div class="bars">${v.b.map(b=>`<div class="bar ${b[4]?"hi":""}"><span>${esc(b[0])}</span><span class="track"><span class="fill" style="left:${b[1]}%;width:${b[2]-b[1]}%"></span></span><span class="v">${esc(b[3])}</span></div>`).join("")}</div><p class="mono" style="font-size:.66rem;color:var(--ink-2);margin-top:8px">${esc(v.cap)}</p>${v.note?`<p class="note">${esc(v.note)}</p>`:""}</div>`;
  return `<div class="viz"><div class="term">${v.l.map((l,i)=>`<div class="ln">${i===0?`<span class="p">›</span> `:""}<span class="${i===0?"":"dim"}">${esc(l)}</span></div>`).join("")}</div></div>`;
}
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const store = { get(k){try{return localStorage.getItem(k)}catch(e){return null}}, set(k,v){try{localStorage.setItem(k,v)}catch(e){}} };
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt = d => new Date(d+"T12:00:00").toLocaleDateString("en-GB",{month:"short",year:"numeric"});
const byName = Object.fromEntries(REPOS.map(r=>[r.name,r]));
const slug = n => "p-"+n.toLowerCase().replace(/[^a-z0-9]+/g,"-");
const label = r => r.title || r.name;
const head = r => (PLAIN[r.name]||{}).head || r.why;
const stackOf = r => r.tools.filter(t=>t!=="Eval harness");
const finePointer = matchMedia("(hover:hover) and (pointer:fine)").matches;

let reduce = store.get("reduce") ? store.get("reduce")==="1" : matchMedia("(prefers-reduced-motion: reduce)").matches;
function applyMotion(){ document.body.classList.toggle("motion",!reduce); document.body.classList.toggle("no-motion",reduce); $("#btn-motion").setAttribute("aria-pressed",reduce); if(reduce) $$(".rv").forEach(e=>e.classList.add("in")); onScroll(); }
$("#btn-motion").onclick=()=>{ reduce=!reduce; store.set("reduce",reduce?"1":"0"); applyMotion(); };

function flowHTML(fl){ if(!fl) return ""; return `<div class="flow" aria-label="Input: ${esc(fl[0])}. AI: ${esc(fl[1])}. Result: ${esc(fl[2])}."><div class="st"><b>Input</b>${esc(fl[0])}</div><span class="ar" aria-hidden="true">→</span><div class="st ai"><b>AI</b>${esc(fl[1])}</div><span class="ar" aria-hidden="true">→</span><div class="st out"><b>Result</b>${esc(fl[2])}</div></div>`; }
const flowOf = r => flowHTML((PLAIN[r.name]||{}).flow);

// marquee
const top = REPOS.filter(r=>!r.cats.includes("early"));
const r1 = top.map(r=>`<a class="mq-it" href="#${slug(r.name)}" data-open="${r.name}"><b>${esc(label(r))}</b><span>${esc(head(r))}</span></a>`).join("");
$("#mq1").innerHTML = r1 + `<span class="dup" style="display:contents" aria-hidden="true">${r1.replace(/<a /g,'<a tabindex="-1" ')}</span>`;

// services
const SERVICES = [
 ["Contract and document review","Reads long legal text, flags what matters, and quotes the exact line so you can check it.",["A German lease","Checks each clause against known court rulings","Flags, the law, and a fair rewrite"],["klausel-accel-berlin"]],
 ["Answers from your own documents","Search that finds the right page and cites it, and says “not in here” instead of guessing.",["A question about your docs","Finds and reranks the right passages","An answer with its source"],["rag-eval-harness","study-helper-agent"]],
 ["AI agents that use tools","Assistants that pick the right tool, call real APIs, and review code like a teammate.",["A pull request or a request","Chooses tools and reads the code","A review, or the answer from the API"],["Agentic-Code-Reviewer","github-mcp"]],
 ["Plain-English database questions","Ask in words, get the right query. If the question is vague, it asks first.",["“Who is our best member?”","Asks what “best” means, then writes SQL","The right answer, read-only"],["text2sql-clarification-engine"]],
 ["Private AI that stays on your machine","Speech, video and text analysed locally, so nothing leaves the laptop.",["A recording or a private file","Runs open models on your own machine","Feedback, with nothing uploaded"],["smart-speaking","privacy-first-llm-eval"]],
 ["Shipping it to production","Docker, databases, cloud and CI, so the thing actually runs for real users.",["Code on a laptop","Containers, database, cache, CI","A live app that costs little to run"],["bvg-late-note","bookmark-manager"]]
];
$("#svc").innerHTML = SERVICES.map((s,i)=>`<div class="svc-row rv"><div class="svc-t"><span class="n">${String(i+1).padStart(2,"0")}</span><h3>${esc(s[0])}</h3></div><div class="svc-d"><p>${esc(s[1])}</p><div class="used">${s[3].map(n=>`<button data-open="${n}">${esc(label(byName[n]))} →</button>`).join("")}</div></div>${flowHTML(s[2])}</div>`).join("");

// stacking cards
const FEATURE = ["klausel-accel-berlin","bvg-late-note","Agentic-Code-Reviewer","github-mcp","rag-eval-harness","text2sql-clarification-engine"];
$("#stack").innerHTML = FEATURE.map((n,i)=>{ const r=byName[n]; return `<div class="sc-wrap" style="--i:${i}"><article class="sc" id="${slug(n)}">
  <div class="sc-l"><div class="tag">${r.cats.map(c=>`<span>${esc(CATS[c])}</span>`).join("")}${r.homepage?`<span class="live">● live</span>`:""}</div>
   <span class="sc-num">${String(i+1).padStart(2,"0")} / ${String(FEATURE.length).padStart(2,"0")}</span>
   <h3>${esc(label(r))}</h3><p class="head">${esc(head(r))}</p><p class="why">${esc(r.why)}</p>
   <div class="acts"><button class="btn hot sm" data-open="${n}">Read the case study</button>${r.homepage?`<a class="btn line sm" href="${r.homepage}" target="_blank" rel="noopener">Live ↗</a>`:""}<a class="btn line sm" href="${GH+n}" target="_blank" rel="noopener">GitHub ↗</a></div></div>
  <div class="sc-r">${flowOf(r)}${vizHTML(r.viz)}</div></article></div>`; }).join("");

// more builds grid
const rest = REPOS.filter(r=>!FEATURE.includes(r.name)&&!r.cats.includes("early"));
const early = REPOS.filter(r=>r.cats.includes("early"));
$("#repo-count").textContent = `${TOTAL_PUBLIC} public repos on GitHub`;
$("#grid").innerHTML = rest.map(r=>`<article class="card" id="${slug(r.name)}"><span class="k">${r.cats.map(c=>CATS[c]).join(" · ")}</span><h4>${esc(label(r))}</h4><p class="head">${esc(head(r))}</p>
  <div class="row"><span class="meta">${esc(r.lang)} · ${fmt(r.pushed)}</span><button class="hood-btn" data-hood aria-expanded="false">under the hood</button></div>
  <div class="hood" hidden>${stackOf(r).map(t=>`<span>${esc(t)}</span>`).join("")}</div>
  <button class="open" aria-label="Open the case study for ${esc(label(r))}" data-open="${r.name}"></button></article>`).join("")
  + `<article class="card early-card"><span class="k">${esc(CATS.early)}</span><h4>Where it started</h4><p class="head">Two small early programs: a game and a file server.</p>
  <ul class="early-list">${early.map(r=>`<li id="${slug(r.name)}"><button data-open="${r.name}"><b>${esc(label(r))}</b><span>${esc(head(r))}</span></button></li>`).join("")}</ul></article>`;

// dialog
function related(r){ return REPOS.filter(o=>o!==r).map(o=>({o,s:o.cats.filter(c=>r.cats.includes(c)).length*2+o.tools.filter(t=>r.tools.includes(t)&&t!=="Python").length})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,3).map(x=>x.o); }
const dlg=$("#dlg");
function openRepo(name,push=true){
  const r=byName[name]; if(!r) return; const rel=related(r);
  $("#story").innerHTML=`<button class="close" aria-label="Close" id="dlg-close">✕</button>
   <span class="k">${r.cats.map(c=>CATS[c]).join(" · ")}</span><h3 id="dlg-title">${esc(label(r))}</h3><p class="head">${esc(head(r))}</p>
   ${flowOf(r)}
   <div class="cs">${r.problem?`<section><h4>The problem</h4><p>${esc(r.problem)}</p></section>`:""}${r.decisions?`<section><h4>What I decided</h4><ul>${r.decisions.map(d=>`<li>${esc(d)}</li>`).join("")}</ul></section>`:""}${r.outcome?`<section><h4>${r.problem?"What happened":"What it does"}</h4><p>${esc(r.outcome)}</p></section>`:""}${r.limits?`<section><h4>What didn't work</h4><p>${esc(r.limits)}</p></section>`:""}</div>
   ${vizHTML(r.viz)}
   ${r.extra?r.extra.map(x=>`<p style="margin-top:14px;color:var(--mute)"><b style="color:var(--amber)">${esc(x.name)} · ${esc(x.label)}:</b> ${esc(x.desc)} <a href="${x.href}" target="_blank" rel="noopener">${esc(x.link)} ↗</a></p>`).join(""):""}
   <div class="acts">${r.homepage?`<a class="btn hot sm" href="${r.homepage}" target="_blank" rel="noopener">Open the live site ↗</a>`:""}<a class="btn ${r.homepage?"line":"hot"} sm" href="${GH+r.name}" target="_blank" rel="noopener">View on GitHub ↗</a><a class="btn line sm" href="#contact" data-close>Talk to me about this</a><button class="btn line sm" data-share="${slug(r.name)}">Share</button></div>
   <details class="drawer"><summary>Under the hood</summary><div class="inner"><p>${esc(r.desc)}</p><dl><div><dt>Language</dt><dd>${esc(r.lang)}</dd></div><div><dt>Last update</dt><dd>${fmt(r.pushed)}</dd></div><div><dt>Stack</dt><dd>${esc(stackOf(r).join(", "))}</dd></div></dl>${r.topics?`<div class="tags">${r.topics.map(t=>`<span>${esc(t)}</span>`).join("")}</div>`:""}</div></details>
   ${rel.length?`<div class="related"><span class="eyebrow">Related work</span><div>${rel.map(o=>`<button class="btn line sm" data-open="${o.name}">${esc(label(o))}</button>`).join("")}</div></div>`:""}`;
  if(!dlg.open) dlg.showModal(); dlg.scrollTop=0; $("#dlg-close").onclick=()=>dlg.close(); if(push) setHash(slug(r.name));
}
dlg.addEventListener("click",e=>{ if(e.target===dlg) dlg.close(); });
dlg.addEventListener("close",()=>{ if(location.hash.startsWith("#p-")) setHash("work"); });
document.addEventListener("click",e=>{
  const h=e.target.closest("[data-hood]"); if(h){ const box=h.closest(".card").querySelector(".hood"); box.hidden=!box.hidden; h.setAttribute("aria-expanded",!box.hidden); return; }
  if(e.target.closest("[data-close]")) dlg.close();
  const o=e.target.closest("[data-open]"); if(o){ e.preventDefault(); openRepo(o.dataset.open); }
  const s=e.target.closest("[data-share]"); if(s) share(s.dataset.share);
  if(e.target.closest("#links a")) closeMenu();
});

// nav: solid on scroll, mobile menu, active section
const links=$("#links"), mb=$("#menu-btn");
function closeMenu(){ links.classList.remove("open"); mb.setAttribute("aria-expanded","false"); mb.textContent="menu"; }
mb.onclick=()=>{ const on=!links.classList.contains("open"); links.classList.toggle("open",on); mb.setAttribute("aria-expanded",on); mb.textContent=on?"close":"menu"; };
const navIO=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) $$("[data-nav]").forEach(a=>a.setAttribute("aria-current",a.dataset.nav===e.target.id)); }),{rootMargin:"-45% 0px -50% 0px"});
["work","about","build","try","path","contact"].forEach(id=>navIO.observe(document.getElementById(id)));
const rvIO=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); rvIO.unobserve(e.target);} }),{rootMargin:"0px 0px -8% 0px"});
$$(".rv").forEach(el=>{ if(el.getBoundingClientRect().top<innerHeight) el.classList.add("in"); rvIO.observe(el); });

// scroll: nav background, stacked cards shrink as the next one covers them
const scs=$$(".sc-wrap");
function onScroll(){
  $("#nav").classList.toggle("solid",scrollY>40);
  scs.forEach((w,i)=>{ const next=scs[i+1], c=w.firstElementChild; if(reduce||!next||innerWidth<=640){ c.style.setProperty("--s",1); return; }
    const a=w.getBoundingClientRect().top, b=next.getBoundingClientRect().top, gap=Math.max(1,innerHeight*.75);
    const p=Math.min(1,Math.max(0,1-(b-a)/gap)); c.style.setProperty("--s",(1-p*.06).toFixed(3)); });
}
let tick=false; addEventListener("scroll",()=>{ if(tick) return; tick=true; requestAnimationFrame(()=>{ tick=false; onScroll(); }); },{passive:true});
addEventListener("resize",onScroll);

// hero portrait and about blobs follow the mouse, eased
(function(){
  if(!finePointer) return; const me=$("#me"), blobs=$$(".blob"); let tx=0,ty=0,x=0,y=0,on=false;
  const loop=()=>{ x+=(tx-x)*.07; y+=(ty-y)*.07; me.style.setProperty("--px",Math.round(x*22)+"px"); me.style.setProperty("--py",Math.round(y*12)+"px");
    blobs.forEach(b=>{ const d=+b.dataset.depth||1; b.style.setProperty("--bx",(x*30*d).toFixed(1)+"px"); b.style.setProperty("--by",(y*24*d).toFixed(1)+"px"); });
    if(Math.abs(tx-x)+Math.abs(ty-y)>.002) requestAnimationFrame(loop); else on=false; };
  addEventListener("pointermove",e=>{ if(reduce) return; tx=e.clientX/innerWidth-.5; ty=e.clientY/innerHeight-.5; if(!on){ on=true; requestAnimationFrame(loop); } },{passive:true});
})();

// 3D tilt on "more builds" cards: eased, clamped to ±10deg, mouse only
const tilt=new Map();
function tiltLoop(){ let alive=false; tilt.forEach((s,c)=>{ s.x+=(s.tx-s.x)*.16; s.y+=(s.ty-s.y)*.16; s.l+=(s.tl-s.l)*.16;
  c.style.setProperty("--rx",s.x.toFixed(2)+"deg"); c.style.setProperty("--ry",s.y.toFixed(2)+"deg"); c.style.setProperty("--lift",s.l.toFixed(1)+"px");
  if(Math.abs(s.tx-s.x)+Math.abs(s.ty-s.y)+Math.abs(s.tl-s.l)>.02) alive=true; else if(!s.tl){ tilt.delete(c); } });
  tiltLoop.on=alive; if(alive) requestAnimationFrame(tiltLoop); }
const kick=()=>{ if(!tiltLoop.on){ tiltLoop.on=true; requestAnimationFrame(tiltLoop); } };
if(finePointer) document.addEventListener("pointermove",e=>{ if(reduce||e.pointerType!=="mouse") return; const c=e.target.closest(".card"); if(!c) return;
  const b=c.getBoundingClientRect(), nx=(e.clientX-b.left)/b.width-.5, ny=(e.clientY-b.top)/b.height-.5, cl=v=>Math.max(-10,Math.min(10,v));
  const s=tilt.get(c)||{x:0,y:0,l:0}; s.tx=cl(-ny*16); s.ty=cl(nx*16); s.tl=-4; tilt.set(c,s);
  c.style.setProperty("--mx",((nx+.5)*100).toFixed(1)+"%"); c.style.setProperty("--my",((ny+.5)*100).toFixed(1)+"%"); kick(); });
document.addEventListener("pointerout",e=>{ const c=e.target.closest(".card"); if(c&&!c.contains(e.relatedTarget)&&tilt.has(c)){ const s=tilt.get(c); s.tx=0; s.ty=0; s.tl=0; kick(); } });

// try it
$("#presets").innerHTML = TRY.map((t,i)=>`<button class="preset" data-try="${i}" aria-pressed="false"><em>${esc(t.tag)}</em><b>${esc(t.title)}</b><span>${esc(t.sub)}</span></button>`).join("");
let runId=0;
function runTry(i){ const t=TRY[i], my=++runId, sc=$("#screen"); $$(".preset").forEach(b=>b.setAttribute("aria-pressed",b.dataset.try==i));
  sc.innerHTML=`<div class="bar3"><i></i><i></i><i></i><span>${esc(t.screen)}</span></div>`; let k=0;
  const step=()=>{ if(my!==runId) return; sc.querySelector(".caret")?.remove(); if(k>=t.lines.length) return;
    const [who,html]=t.lines[k++]; const p=document.createElement("p"); p.className="ln "+(who==="opt"?"":who); p.innerHTML=html; sc.appendChild(p);
    if(k<t.lines.length){ const c=document.createElement("span"); c.className="caret"; c.setAttribute("aria-hidden","true"); sc.appendChild(c); }
    setTimeout(step, reduce?0:(who==="you"?650:900)); };
  step(); }
$("#presets").addEventListener("click",e=>{ const b=e.target.closest("[data-try]"); if(b) runTry(+b.dataset.try); });

// copy, share, routing
function setHash(h){ try{ history.replaceState(null,"","#"+h) }catch(e){ location.hash=h } }
function share(h){ setHash(h); copy(location.href.split("#")[0]+"#"+h,"Link copied"); }
function copy(text,msg){ if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(()=>toast(msg),()=>fallback(text)); else fallback(text); }
function fallback(text){ const t=$("#toast"); t.innerHTML=`<label>Copy: <input id="toast-in" value="${esc(text)}" readonly></label>`; t.hidden=false; const i=$("#toast-in"); i.focus(); i.select(); clearTimeout(t._t); t._t=setTimeout(()=>t.hidden=true,6000); }
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.hidden=false; clearTimeout(t._t); t._t=setTimeout(()=>t.hidden=true,2200); }
$("#copy-mail").onclick=()=>copy($("#mail").textContent.trim(),"Email copied");
$("#copy-site").onclick=()=>copy(location.href.split("#")[0],"Portfolio link copied");
function route(){ const h=location.hash.slice(1); if(h.startsWith("p-")){ const r=REPOS.find(x=>slug(x.name)===h); if(r){ document.getElementById(h)?.scrollIntoView({block:"center"}); openRepo(r.name,false); } } }
addEventListener("hashchange",route);

// ---------- interaction layer ----------
// spotlight surfaces
$$(".sc,.step,.stat,.preset").forEach(el=>el.classList.add("spot"));
document.addEventListener("pointermove",e=>{ const el=e.target.closest&&e.target.closest(".spot"); if(!el) return; const b=el.getBoundingClientRect();
  el.style.setProperty("--mx",(e.clientX-b.left)+"px"); el.style.setProperty("--my",(e.clientY-b.top)+"px"); },{passive:true});

// giant name: split into letters that rise toward the cursor; hero light follows too
const letters=[]; $$(".giant > span:not(.sr)").forEach(sp=>{ const t=sp.textContent; sp.textContent=""; sp.setAttribute("aria-hidden","true");
  [...t].forEach(ch=>{ const l=document.createElement("span"); l.className="lt"; l.textContent=ch; sp.appendChild(l); letters.push(l); }); });
const heroOrb=$(".hero .orb");
(function(){ if(!finePointer) return; let mx=-9999,my=-9999,queued=false;
  const run=()=>{ queued=false; letters.forEach(l=>{ const b=l.getBoundingClientRect(); const d=Math.hypot(mx-(b.left+b.width/2),my-(b.top+b.height/2));
      const p=reduce?0:Math.max(0,1-d/260); l.style.setProperty("--p",p.toFixed(3)); });
    if(heroOrb&&!reduce){ heroOrb.style.setProperty("--ox",((mx/innerWidth-.5)*80).toFixed(1)+"px"); heroOrb.style.setProperty("--oy",((my/innerHeight-.5)*60).toFixed(1)+"px"); } };
  addEventListener("pointermove",e=>{ if(scrollY>innerHeight) return; mx=e.clientX; my=e.clientY; if(!queued){ queued=true; requestAnimationFrame(run); } },{passive:true});
  $(".hero").addEventListener("pointerleave",()=>{ mx=my=-9999; requestAnimationFrame(run); });
})();

// talk to the photo
const LINES=["Hi, I'm Abdul 👋","I build LLM systems, and the evals that prove they work.","Six months shipping production systems at Think3DDD.","Building full-time in Berlin right now.",finePointer?"Press / to jump anywhere on this page.":"Tap search up top to jump anywhere.","Looking for an AI Engineering Werkstudent role. Say hi below!"];
let li=0; const me=$("#me"), bub=$("#bubble");
function talk(){ li=(li+1)%LINES.length; bub.classList.add("pop"); me.classList.add("boop");
  setTimeout(()=>{ bub.textContent=LINES[li]; bub.classList.remove("pop"); me.classList.remove("boop"); },reduce?0:180); }
me.addEventListener("click",talk); me.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); talk(); } });

// scroll progress + marquee skew from scroll speed
const prog=$("#prog"), mqEl=$(".marquee"); let lastY=scrollY, sk=0, skOn=false;
function skLoop(){ sk*=.88; mqEl.style.setProperty("--sk",sk.toFixed(2)+"deg"); if(Math.abs(sk)>.05) requestAnimationFrame(skLoop); else { mqEl.style.setProperty("--sk","0deg"); skOn=false; } }
addEventListener("scroll",()=>{ const h=document.documentElement.scrollHeight-innerHeight; prog.style.setProperty("--sp",h>0?(scrollY/h).toFixed(4):0);
  const v=scrollY-lastY; lastY=scrollY; if(reduce) return; sk=Math.max(-8,Math.min(8,sk+v*.06)); if(!skOn){ skOn=true; requestAnimationFrame(skLoop); } },{passive:true});

// stats count up when they come into view
const cIO=new IntersectionObserver(es=>es.forEach(e=>{ if(!e.isIntersecting) return; cIO.unobserve(e.target); const el=e.target, m=el.textContent.match(/^(\d+)(.*)$/); if(!m||reduce) return;
  const n=+m[1], suf=m[2], t0=performance.now(), dur=1200; const f=t=>{ const k=Math.min(1,(t-t0)/dur), v=Math.round(n*(1-Math.pow(1-k,3))); el.textContent=v+suf; if(k<1) requestAnimationFrame(f); }; requestAnimationFrame(f); }),{threshold:.6});
$$(".stat b").forEach(b=>cIO.observe(b));

// custom cursor + magnetic buttons (mouse only)
(function(){ if(!finePointer) return; const cur=$("#cur"), dot=$("#cur-dot"), ct=$("#cur-t"); let x=0,y=0,cx=0,cy=0,run=false;
  const loop=()=>{ cx+=(x-cx)*.2; cy+=(y-cy)*.2; cur.style.transform=`translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px)`; dot.style.transform=`translate(${x}px,${y}px)`;
    if(Math.abs(x-cx)+Math.abs(y-cy)>.3) requestAnimationFrame(loop); else run=false; };
  let mag=null;
  addEventListener("pointermove",e=>{ if(e.pointerType!=="mouse") return; x=e.clientX; y=e.clientY;
    document.body.classList.toggle("has-cur",!reduce); if(!run){ run=true; requestAnimationFrame(loop); }
    const t=e.target.closest?e.target:null; const big=t&&t.closest(".card,.mq-it[data-open],#me"); const hov=t&&t.closest("a,button,[role=button],input,summary");
    cur.classList.toggle("big",!!big); cur.classList.toggle("hover",!big&&!!hov);
    if(big) ct.textContent=big.id==="me"?"say hi":"open";
    const m=!reduce&&t&&t.closest(".btn,.chip");
    if(mag&&mag!==m){ mag.style.setProperty("--mgx","0px"); mag.style.setProperty("--mgy","0px"); mag=null; }
    if(m){ const b=m.getBoundingClientRect(); m.style.setProperty("--mgx",((x-(b.left+b.width/2))*.28).toFixed(1)+"px"); m.style.setProperty("--mgy",((y-(b.top+b.height/2))*.35).toFixed(1)+"px"); mag=m; }
  },{passive:true});
  document.addEventListener("pointerleave",()=>document.body.classList.remove("has-cur"));
})();

// command menu: ⌘K, Ctrl+K or /
function goLink(u){ const a=document.createElement("a"); a.href=u; a.target="_blank"; a.rel="noopener"; document.body.appendChild(a); a.click(); a.remove(); }
const kd=$("#cmdk"), kin=$("#k-in"), kl=$("#k-list");
if(!finePointer) $("#k-key").remove(); else if(!/Mac/.test(navigator.platform||navigator.userAgent)) $("#k-key").textContent="Ctrl K";
const SECTIONS=[["Selected work","work"],["About","about"],["What I build","build"],["Try it","try"],["The path","path"],["Contact","contact"]];
const ITEMS=[
  ...SECTIONS.map(([n,id])=>({n,k:"section",go:()=>document.getElementById(id).scrollIntoView({behavior:reduce?"auto":"smooth"})})),
  ...REPOS.map(r=>({n:label(r),k:"project",s:head(r)+" "+r.tools.join(" "),go:()=>openRepo(r.name)})),
  {n:"Open my CV",k:"cv",s:"resume lebenslauf",go:()=>openCV()},
  {n:"Email me",k:"action",go:()=>openMail()},
  {n:"Copy my email",k:"action",go:()=>copy($("#mail").textContent.trim(),"Email copied")},
  {n:"Open GitHub",k:"link",go:()=>goLink("https://github.com/AbdulMuhaiminKhan")},
  {n:"Open LinkedIn",k:"link",go:()=>goLink("https://www.linkedin.com/in/abdulmuhaiminkhan")},
  {n:"Toggle reduced motion",k:"action",go:()=>$("#btn-motion").click()},
];
let kSel=0, kRes=[];
function kRender(){ const q=kin.value.trim().toLowerCase();
  kRes=ITEMS.filter(i=>!q||(i.n+" "+(i.s||"")+" "+i.k).toLowerCase().includes(q)).slice(0,12); kSel=Math.min(kSel,Math.max(0,kRes.length-1));
  kl.innerHTML=kRes.length?kRes.map((i,j)=>`<li role="option" id="k-${j}" data-k="${j}" aria-selected="${j===kSel}">${esc(i.n)}<span>${i.k}</span></li>`).join(""):`<li class="empty">Nothing matches “${esc(kin.value)}”</li>`;
  kin.setAttribute("aria-activedescendant",kRes.length?"k-"+kSel:""); kl.querySelector('[aria-selected="true"]')?.scrollIntoView({block:"nearest"}); }
function kOpen(){ if(dlg.open) dlg.close(); kin.value=""; kSel=0; kRender(); kd.showModal(); kin.focus(); }
function kGo(j){ const i=kRes[j]; if(!i) return; kd.close(); i.go(); }
$("#k-btn").onclick=kOpen;
kin.addEventListener("input",()=>{ kSel=0; kRender(); });
kin.addEventListener("keydown",e=>{ if(e.key==="ArrowDown"){ e.preventDefault(); kSel=(kSel+1)%Math.max(1,kRes.length); kRender(); }
  else if(e.key==="ArrowUp"){ e.preventDefault(); kSel=(kSel-1+kRes.length)%Math.max(1,kRes.length); kRender(); }
  else if(e.key==="Enter"){ e.preventDefault(); kGo(kSel); } });
kl.addEventListener("click",e=>{ const li=e.target.closest("[data-k]"); if(li) kGo(+li.dataset.k); });
kl.addEventListener("pointermove",e=>{ const li=e.target.closest("[data-k]"); if(li&&+li.dataset.k!==kSel){ kSel=+li.dataset.k; kl.querySelectorAll("[data-k]").forEach(x=>x.setAttribute("aria-selected",+x.dataset.k===kSel)); } });
kd.addEventListener("click",e=>{ if(e.target===kd) kd.close(); });
document.addEventListener("keydown",e=>{ const typing=/INPUT|TEXTAREA/.test(document.activeElement.tagName);
  if(((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k")||(e.key==="/"&&!typing&&!kd.open)){ e.preventDefault(); kd.open?kd.close():kOpen(); } });


// CV + email dialogs (mailto alone is blocked in many embeds, so offer web mail and copy)
const cvd=$("#cvd"), maild=$("#maild");
function openCV(){ [dlg,maild].forEach(d=>d.open&&d.close()); cvd.showModal(); cvd.scrollTop=0; }
function openMail(){ [dlg,cvd].forEach(d=>d.open&&d.close()); maild.showModal(); }
[cvd,maild].forEach(d=>d.addEventListener("click",e=>{ if(e.target===d||e.target.closest("[data-x]")) d.close(); }));
document.addEventListener("click",e=>{ if(e.target.closest("[data-cv]")){ e.preventDefault(); openCV(); } else if(e.target.closest("[data-mail]")){ e.preventDefault(); openMail(); } else if(e.target.closest("[data-copymail]")) copy("abdul.muhaimin.khan.official@gmail.com","Email copied"); });
applyMotion(); runTry(0); route();

})();

