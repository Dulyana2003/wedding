/* Dulyana & Janitha — wedding invitation script: envelope opening, countdown, music, RSVP form, couple dashboard */
const MODE="netlify";
const MUSIC="music.mp3";
const LG="logo-gold.png",LGD="logo-dark.png";
document.querySelectorAll("[data-logo]").forEach(i=>i.src=LG);document.querySelectorAll("[data-logod]").forEach(i=>i.src=LGD);
/* ===== EDIT THESE DETAILS ===== */
const W={date:"2027-01-15T16:00:00+05:30",rsvpBy:"25 December 2026",
venue:"Heritance Kandalama · Kasyapa Hall",addr:"Heritance Kandalama, Dambulla, Sri Lanka",map:"https://maps.app.goo.gl/S2C95rwjUSHdHjof9",
events:[["4:00 PM","Guest Arrival","Welcome drinks as the evening begins"],["5:15 PM","Marriage Registration","The official beginning of our forever"],["5:40 PM","Poruwa Ceremony","Dulyana & Janitha begin their life together"],["7:00 PM","Cocktails & Photographs","Music and memories"],["8:00 PM","Dinner & Toasts","A celebratory feast"],["11:00 PM","Event Wrap Up","Thank you for celebrating with us"]],
drinks:["Wine","Whisky","Arrack","Cocktails","Beer","Soft drinks / Mocktails","No preference"]};
const $=s=>document.querySelector(s),esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const D=new Date(W.date);
const DP={};new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Colombo",year:"numeric",month:"long",day:"numeric"}).formatToParts(D).forEach(p=>DP[p.type]=p.value);$("#heroDate").textContent=DP.year+" "+DP.month+" "+DP.day;
$("#heroPlace").textContent=W.venue;$("#vName").innerHTML='Heritance Kandalama<span class="hall">Kasyapa Hall</span>';$("#mapBtn").href=W.map;$("#byDate").textContent="Please respond by "+W.rsvpBy;
$("#tl").innerHTML=W.events.map(e=>`<div class="ev reveal from-left"><time>${esc(e[0])}</time><h3>${esc(e[1])}</h3><p>${esc(e[2])}</p></div>`).join("");
const G=(()=>{let g=(new URLSearchParams(location.search).get("to")||"").trim();if(!g&&/^#guest-/.test(location.hash)){try{g=decodeURIComponent(location.hash.slice(7)).replace(/-/g," ").trim()}catch(e){}}return g.slice(0,60)})();
if(G){document.title="Invitation for "+G+" — Dulyana & Janitha";const ge=$("#greet");ge.textContent=G;ge.style.display="block";}
(()=>{if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;const c=$("#flakes"),x=c.getContext("2d");let w,h,F=[];const cols=["#f6e2a2","#e9c768","#c9a24a","#fff3c4","#b8913f"];
const mk=i=>({x:Math.random()*w,y:i?Math.random()*h:-10,s:Math.random()*2.2+1,vy:Math.random()*.2+.06,vx:(Math.random()-.5)*.12,r:Math.random()*6.28,vr:(Math.random()-.5)*.02,p:Math.random()*6.28,vp:Math.random()*.02+.01,c:cols[Math.floor(Math.random()*cols.length)]});
function size(){w=c.width=innerWidth;h=c.height=innerHeight;F=Array.from({length:Math.round(Math.min(90,w/16))},()=>mk(true))}
size();addEventListener("resize",size);
(function f(){x.clearRect(0,0,w,h);for(const q of F){q.y+=q.vy;q.x+=q.vx+Math.sin(q.p)*.14;q.r+=q.vr;q.p+=q.vp;if(q.y>h+10)Object.assign(q,mk(false));
const k=Math.abs(Math.cos(q.p*1.6));x.save();x.translate(q.x,q.y);x.rotate(q.r);x.scale(1,.35+.65*k);x.globalAlpha=.35+.55*k;x.fillStyle=q.c;x.shadowColor="rgba(240,205,110,.8)";x.shadowBlur=q.s*1.5;
x.beginPath();x.moveTo(-q.s,0);x.lineTo(0,-q.s*.8);x.lineTo(q.s*1.1,.2*q.s);x.lineTo(.1*q.s,q.s*.9);x.closePath();x.fill();x.restore()}requestAnimationFrame(f)})()})();
const bgm=$("#bgm"),snd=$("#snd");bgm.src=MUSIC;bgm.preload="auto";bgm.loop=true;let muted=false;try{muted=localStorage.getItem("djmute")==="1"}catch(e){}
function fade(to,ms){const from=bgm.volume,t0=performance.now();(function s(n){const k=Math.min(1,(n-t0)/ms);bgm.volume=from+(to-from)*k;if(k<1)requestAnimationFrame(s)})(t0)}
function playBgm(){muted=false;try{localStorage.removeItem("djmute")}catch(e){}bgm.muted=false;snd.classList.add("on");snd.classList.remove("off");bgm.volume=.25;const p=bgm.play();if(p&&p.then)p.then(()=>fade(.55,1800)).catch(()=>{snd.classList.add("off")})}
snd.onclick=()=>{muted=!muted;try{localStorage.setItem("djmute",muted?"1":"0")}catch(e){}bgm.muted=muted;snd.classList.toggle("off",muted);if(muted)bgm.pause();else{bgm.volume=.55;const p=bgm.play();if(p&&p.catch)p.catch(()=>{})}};
document.addEventListener("visibilitychange",()=>{if(document.hidden)bgm.pause();else if(!muted&&env.classList.contains("open")){const p=bgm.play();if(p&&p.catch)p.catch(()=>{})}});
document.querySelectorAll("h2").forEach(h=>h.dataset.t=h.textContent);
function tapBurst(x,y,n){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;for(let i=0;i<n;i++){const e=document.createElement("i");e.className="tp";const a=Math.random()*6.283,d=30+Math.random()*60;e.style.cssText=`left:${x}px;top:${y}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d-20}px;width:${3+Math.random()*4}px;height:${3+Math.random()*4}px`;document.body.appendChild(e);setTimeout(()=>e.remove(),1000)}}
addEventListener("pointerdown",e=>{if(document.querySelector("#env:not(.gone)"))return;tapBurst(e.clientX,e.clientY,8)});
/* envelope */
const env=$("#envelope");function sfx(){if(muted)return;try{const A=new(window.AudioContext||window.webkitAudioContext)(),n=A.currentTime;
const buf=(d,f)=>{const b=A.createBuffer(1,Math.floor(A.sampleRate*d),A.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*f(i/x.length);return b};
const play=(b,t,fType,fq,g,q)=>{const s=A.createBufferSource();s.buffer=b;const f=A.createBiquadFilter();f.type=fType;f.frequency.value=fq;if(q)f.Q.value=q;const v=A.createGain();v.gain.value=g;s.connect(f);f.connect(v);v.connect(A.destination);s.start(n+t)};
const ping=(f,t,g)=>{const o=A.createOscillator(),v=A.createGain();o.frequency.value=f;v.gain.setValueAtTime(.0001,n+t);v.gain.exponentialRampToValueAtTime(g,n+t+.02);v.gain.exponentialRampToValueAtTime(.0001,n+t+.9);o.connect(v);v.connect(A.destination);o.start(n+t);o.stop(n+t+1)};ping(1318,.05,.12);ping(1976,.16,.08);
const o=A.createOscillator(),og=A.createGain();o.frequency.value=85;og.gain.setValueAtTime(.0001,n+.5);og.gain.exponentialRampToValueAtTime(.35,n+.58);og.gain.exponentialRampToValueAtTime(.0001,n+.95);o.connect(og);og.connect(A.destination);o.start(n+.5);o.stop(n+1);}catch(e){}}
function burst(){const c=$("#spark"),x=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;const r=env.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.4;let P=[];
setTimeout(()=>{P=Array.from({length:70},()=>{const a=-Math.PI/2+(Math.random()-.5)*2.2,v=Math.random()*5+2;return{x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:Math.random()*2.6+.8,l:1,d:Math.random()*.012+.008}});
(function f(){x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.09;p.vx*=.985;p.l-=p.d;if(p.l>0){x.globalAlpha=p.l;x.fillStyle="#f3dfa0";x.shadowColor="#ffd77a";x.shadowBlur=8;x.beginPath();x.arc(p.x,p.y,p.s,0,7);x.fill()}});if(P.some(p=>p.l>0))requestAnimationFrame(f);else x.clearRect(0,0,c.width,c.height)})()},1500)}
function star(x,s){x.beginPath();x.moveTo(0,-s);x.quadraticCurveTo(s*.12,-s*.12,s,0);x.quadraticCurveTo(s*.12,s*.12,0,s);x.quadraticCurveTo(-s*.12,s*.12,-s,0);x.quadraticCurveTo(-s*.12,-s*.12,0,-s);x.fill()}
function sparkles(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;const c=$("#spk"),x=c.getContext("2d"),W=c.width=innerWidth,H=c.height=innerHeight,r=env.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.35,n=W<600?55:90,cols=["#fff6d6","#f3dfa0","#e9c768","#ffffff","#ffd98a"];
const P=Array.from({length:n},(_,i)=>{const a=-Math.PI/2+(Math.random()-.5)*2.6,v=Math.random()*3.4+1.2;return{x:cx+(Math.random()-.5)*r.width*.5,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:Math.random()*7+3,dl:1.3+Math.random()*1.6,life:3.5+Math.random()*3.5,tw:Math.random()*6,ts:3+Math.random()*4,rot:Math.random(),c:cols[i%cols.length],sw:Math.random()*6,dot:i%4===0}});
const t0=performance.now();
(function f(now){const t=(now-t0)/1000;x.clearRect(0,0,W,H);let alive=false;
P.forEach(p=>{const u=(t-p.dl)/p.life;if(u>1)return;alive=true;if(u<0)return;
p.x+=p.vx+Math.sin(t*1.6+p.sw)*.45;p.y+=p.vy;p.vx*=.99;p.vy=p.vy*.985+.012;
const tw=.5+.5*Math.sin(t*p.ts+p.tw),a=Math.min(1,u*10)*Math.min(1,(1-u)*3.3)*(.3+.7*tw);
x.save();x.translate(p.x,p.y);x.rotate(p.rot+t*.3);x.globalAlpha=a;x.fillStyle=p.c;x.shadowColor="#ffd77a";x.shadowBlur=12;
if(p.dot){x.beginPath();x.arc(0,0,p.s*.28*(.6+.6*tw),0,7);x.fill()}else star(x,p.s*(.5+.6*tw));x.restore()});
if(alive)requestAnimationFrame(f);else x.clearRect(0,0,W,H)})(t0)}
function openEnv(){if(env.classList.contains("open"))return;env.classList.add("open");const wrap=$("#env");if(wrap)wrap.classList.add("opening");playBgm();sfx();setTimeout(()=>env.classList.add("out"),2800);setTimeout(()=>{if(wrap)wrap.classList.add("gone")},3700);setTimeout(reveal,4000)}
if(env){env.onclick=openEnv;env.onkeydown=e=>{if(e.key==="Enter"||e.key===" ")openEnv()}}
const io=new IntersectionObserver(es=>{let i=0;es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.style.transitionDelay=Math.min(i++,5)*.14+"s";t.classList.add("in");io.unobserve(t);setTimeout(()=>{t.style.transitionDelay=""},2600)})},{threshold:.12,rootMargin:"0px 0px -8% 0px"});
function reveal(){document.querySelectorAll(".reveal").forEach(el=>io.observe(el))}
addEventListener("scroll",()=>{const m=document.documentElement.scrollHeight-innerHeight;$("#prog").style.width=(m>0?scrollY/m*100:0)+"%"},{passive:true});
/* countdown */
function tick(){let t=D-Date.now();if(t<=0){$("#cd").innerHTML="";$("#cdNote").textContent="The celebration has begun ✦";return}
const d=Math.floor(t/864e5),h=Math.floor(t/36e5)%24,m=Math.floor(t/6e4)%60,s=Math.floor(t/1e3)%60;
$("#cd").innerHTML=[[d,"Days"],[h,"Hours"],[m,"Minutes"],[s,"Seconds"]].map(x=>`<div><b>${String(x[0]).padStart(2,"0")}</b><span>${x[1]}</span></div>`).join("")}
tick();setInterval(tick,1000);
/* stars */
(()=>{const c=$("#stars"),x=c.getContext("2d");let S=[],w,h;function size(){w=c.width=innerWidth;h=c.height=innerHeight;S=Array.from({length:Math.min(160,w/6)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.4+.2,p:Math.random()*6,v:Math.random()*.02+.005,d:Math.random()*.15+.03}))}
size();addEventListener("resize",size);(function f(){x.clearRect(0,0,w,h);S.forEach(s=>{s.p+=s.v;s.y-=s.d*.3;if(s.y<0)s.y=h;x.globalAlpha=.15+.5*Math.abs(Math.sin(s.p));x.fillStyle="#c9a45c";x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill()});requestAnimationFrame(f)})()})();

/* ===== RSVP + private admin (shared db; guests can only read/write their own row) ===== */
let db=null,user=null,uid=null,isAdmin=false,unsub=null;
const COL="rsvps";
let gid;try{gid=localStorage.getItem("djid")||(crypto.randomUUID?crypto.randomUUID():String(Date.now())+String(Math.random()).slice(2));localStorage.setItem("djid",gid)}catch(e){gid=String(Date.now())+String(Math.random()).slice(2)}
const save=async d=>{const r=await fetch("/api/rsvp",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...d,id:gid})});if(!r.ok)throw new Error("save");try{localStorage.setItem("djrsvp",JSON.stringify(d))}catch(e){}};
function form(prev){prev=prev||{};const att=prev.attending;
$("#rsvpBox").innerHTML=`<form id="f"><label>Your full name</label><input type="text" id="name" required maxlength="80" value="${esc(prev.name||G)}">
<label>Will you attend?</label><div class="seg"><label><input type="radio" name="att" value="yes" ${att==="yes"?"checked":""} required><span>Joyfully accepts</span></label><label><input type="radio" name="att" value="no" ${att==="no"?"checked":""}><span>Regretfully declines</span></label></div>
<div id="more"><label>Will you be having alcohol?</label><div class="seg two"><label><input type="radio" name="alc" value="1" ${prev.alc?"checked":""}><span><i class="ck"></i>Yes, I will</span></label><label><input type="radio" name="alc" value="0" ${prev.alc===0&&prev.attending==="yes"?"checked":""}><span><i class="ck"></i>No, I won't</span></label></div>
<label>Dietary requirements</label><textarea id="diet" rows="3" maxlength="300" placeholder="Vegetarian, allergies, etc. (optional)">${esc(prev.diet)}</textarea></div>
<label>A note for the couple (optional)</label><textarea id="msg" rows="2" maxlength="300">${esc(prev.msg)}</textarea>
<p style="text-align:center;margin-top:28px"><button class="btn" type="submit">${prev.name?"Update RSVP":"Send RSVP"}</button></p>
<p class="note" id="st">${prev.name?"You've already replied — you may update your response.":"Only Dulyana & Janitha can see your reply."}</p></form>`;
const f=$("#f"),more=$("#more");const sync=()=>more.style.display=(f.querySelector("input[name=att]:checked")||{}).value==="no"?"none":"block";f.addEventListener("change",sync);sync();
f.onsubmit=async e=>{e.preventDefault();const no=(f.querySelector("input[name=att]:checked")||{}).value==="no";if(!no&&!f.querySelector("input[name=alc]:checked")){$("#st").textContent="Please tell us whether you will be having alcohol.";return}const d={name:$("#name").value.trim(),attending:(f.querySelector("input[name=att]:checked")||{}).value,count:no?0:1,alc:no?0:+f.querySelector("input[name=alc]:checked").value,drink:no?"":(f.querySelector("input[name=alc]:checked").value==="1"?"Alcohol":"No alcohol"),diet:no?"":$("#diet").value.trim(),msg:$("#msg").value.trim(),inv:G,at:new Date().toISOString()};
$("#st").textContent="Sending…";try{await save(d);$("#rsvpBox").innerHTML=`<div class="msg" style="padding:10px"><span class="script" style="font-size:44px">Thank you, ${esc(d.name.split(" ")[0])}</span><br>${no?"We will miss you, and are grateful you let us know.":"We can't wait to celebrate with you!"}<p class="note"><a href="#rsvp" id="ed" style="color:var(--gold)">Edit my response</a></p></div>`;{const b=$("#rsvpBox").getBoundingClientRect();tapBurst(b.left+b.width/2,b.top+70,26)}$("#ed").onclick=ev=>{ev.preventDefault();form(d)}}catch(err){$("#st").textContent="Sorry, something went wrong. Please try again."}}}
async function initRsvp(){let prev=null;try{prev=JSON.parse(localStorage.getItem("djrsvp")||"null")}catch(e){}form(prev);route()}
/* admin */
let pw="",timer=null;
function route(){const on=/^#(admin|invite)$/.test(location.hash);document.body.classList.toggle("admin",on);clearInterval(timer);if(!on)return;scrollTo(0,0);
$("#admin").innerHTML=`<div style="text-align:center"><span class="eyebrow">Couple only</span><h2 class="script" style="font-size:56px">Guest Dashboard</h2><form id="lg" style="max-width:360px;margin:20px auto"><label>Password</label><input type="password" id="pw" autocomplete="current-password"><p style="text-align:center;margin-top:20px"><button class="btn" type="submit">Open</button> <a class="btn ghost" href="#">Back</a></p><p class="note" id="lm"></p></form></div><div id="gt"></div><div id="dash"></div>`;
$("#lg").onsubmit=async e=>{e.preventDefault();pw=$("#pw").value;await load(true)}}
async function load(first){try{const r=await fetch("/api/admin",{headers:{"x-admin-key":pw}});if(r.status===401){if(first)$("#lm").textContent="Wrong password.";return}if(!r.ok){let m="";try{m=(await r.json()).error||""}catch(_){}if(first)$("#lm").textContent=/ADMIN_PASSWORD/.test(m)?"The dashboard password isn't set up on the server yet. Please redeploy the site.":"Couldn't load responses ("+r.status+"). Please try again.";return}const rows=await r.json();$("#lg").style.display="none";gtools();dash(rows);clearInterval(timer);timer=setInterval(()=>load(false),15000)}catch(e){if(first)$("#lm").textContent="Couldn't load responses."}}
function dash(r){r.sort((a,b)=>(b.at||"").localeCompare(a.at||""));const yes=r.filter(x=>x.attending==="yes"),no=r.filter(x=>x.attending==="no"),tot=yes.reduce((a,x)=>a+(+x.count||0),0);
const dr={};yes.forEach(x=>dr[x.drink]=(dr[x.drink]||0)+(+x.count||1));
const diets=yes.filter(x=>x.diet),alc=yes.reduce((a,x)=>a+(+x.alc||0),0);
$("#dash").innerHTML=`<div class="stats"><div class="card stat"><b>${r.length}</b><span>Responses</span></div><div class="card stat"><b>${yes.length}</b><span>Accepting</span></div><div class="card stat"><b>${tot}</b><span>Total guests</span></div><div class="card stat"><b>${no.length}</b><span>Declined</span></div><div class="card stat"><b>${alc}</b><span>Having alcohol</span></div></div>
<div class="two"><div class="card"><h3>Drinks</h3>${Object.entries(dr).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="bar"><span>${esc(k)}</span><b>${v}</b></div>`).join("")||'<p class="note">No data yet</p>'}</div>
<div class="card"><h3>Dietary requirements</h3>${diets.map(x=>`<div class="bar"><span>${esc(x.name)}</span><span style="text-align:right;color:var(--mute)">${esc(x.diet)}</span></div>`).join("")||'<p class="note">None reported</p>'}</div></div>
<div class="card"><h3 style="font-size:22px;color:var(--gold2);margin-bottom:10px">All responses</h3><div class="tw"><table><tr><th>Guest</th><th>Reply</th><th>Count</th><th>Alcohol</th><th>Drink</th><th>Dietary</th><th>Note</th></tr>
${r.map(x=>`<tr><td>${esc(x.name)}${x.inv&&x.inv!==x.name?`<br><small style="color:var(--mute)">invited as ${esc(x.inv)}</small>`:""}</td><td><span class="tag ${x.attending==="yes"?"yes":"no"}">${x.attending==="yes"?"Attending":"Declined"}</span></td><td>${x.count||0}</td><td>${x.alc===undefined?"–":x.alc>1?x.alc:(x.alc?"Yes":"No")}</td><td>${esc(x.drink)}</td><td>${esc(x.diet)}</td><td>${esc(x.msg)}</td></tr>`).join("")||'<tr><td colspan="7" class="note">No responses yet</td></tr>'}</table></div></div>
<p style="text-align:center;margin-top:28px"><button class="btn" id="csv">Download CSV</button> <a class="btn ghost" href="#">Back to invitation</a></p>`;
$("#csv").onclick=async()=>{const q=v=>'"'+String(v??"").replace(/"/g,'""')+'"';
const rows=[["Name","Attending","Count","Alcohol","Drink","Dietary","Note"],...r.map(x=>[x.name,x.attending,x.count,x.alc,x.drink,x.diet,x.msg])];
const bl=new Blob([rows.map(a=>a.map(q).join(",")).join("\n")],{type:"text/csv"}),u=URL.createObjectURL(bl),an=document.createElement("a");an.href=u;an.download="dj-rsvps.csv";an.click()}}
function gtools(){const gt=$("#gt");if(!gt||gt.dataset.on)return;gt.dataset.on=1;
const base=location.origin+location.pathname;
const mk=n=>MODE!=="claude"?base+"?to="+encodeURIComponent(n):base+"#guest-"+n.replace(/[^A-Za-z0-9]+/g,"-").replace(/^-|-$/g,"");
let saved="";try{saved=localStorage.getItem("djguests")||""}catch(e){}
gt.innerHTML=`<div class="card" style="margin-bottom:20px;text-align:left"><h3 style="font-size:26px;color:var(--gold2);margin-bottom:6px">Personal invitations</h3><p class="note" style="margin:0 0 12px;text-align:left">Type a guest's name and press Add. Their personal link appears below, ready to copy or send on WhatsApp.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><input type="text" id="g1" maxlength="60" placeholder="Guest name, e.g. Mr. Nimal Perera" style="flex:1;min-width:200px"><button class="btn" id="ga" type="button">Add</button></div><p class="note" style="text-align:left;margin:16px 0 6px">Or paste many names, one per line:</p><textarea id="gn" rows="5" placeholder="Mr. Nimal Perera
Mrs. Sandya Perera
Mr. & Mrs. Ruwan Silva">${esc(saved)}</textarea><p style="margin-top:14px"><button class="btn" id="gm" type="button">Create links</button></p><div id="gl"></div></div>`;
const render=()=>{const names=$("#gn").value.split("\n").map(x=>x.trim()).filter(Boolean);try{localStorage.setItem("djguests",$("#gn").value)}catch(e){}
$("#gl").innerHTML=names.map((n,i)=>{const l=mk(n);const msg=n+", you are warmly invited to the wedding of Dulyana & Janitha on 15 January 2027 at Heritance Kandalama. Please open your personal invitation: "+l;return `<div class="bar" style="flex-wrap:wrap;gap:8px;align-items:center"><span>${esc(n)}</span><span><button class="btn ghost" data-c="${i}" type="button" style="padding:8px 16px;font-size:12px">Copy link</button> <a class="btn ghost" target="_blank" rel="noopener" style="padding:8px 16px;font-size:12px" href="https://wa.me/?text=${encodeURIComponent(msg)}">WhatsApp</a></span></div>`}).join("");
$("#gl").querySelectorAll("[data-c]").forEach(b=>b.onclick=async()=>{const l=mk(names[+b.dataset.c]);try{await navigator.clipboard.writeText(l);b.textContent="Copied ✓"}catch(e){prompt("Copy this link",l)}})};
$("#gm").onclick=render;const add=()=>{const n=$("#g1").value.trim();if(!n)return;const t=$("#gn");t.value=(t.value.trim()?t.value.trim()+"\n":"")+n;$("#g1").value="";render()};$("#ga").onclick=add;$("#g1").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();add()}};if(saved)render()}
addEventListener("hashchange",route);
initRsvp();
