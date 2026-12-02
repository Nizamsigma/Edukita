/* EduKita, dibuat oleh Kelompok 5:
   Muhammad Nizam Al Jabbar H/23, Dylan Favian Yardani/13, Sean Alexander Maulana Rizqi
   Data (mapel, materi, soal, title, profil, fitur) dibaca dari folder data/*.json
   Konfigurasi database ada di js/config.js */
(async function(){
let D,TP,B,TL,AV,CL;
/* ===== 0. Memuat data JSON ===== */
try{
const get=u=>fetch(u).then(r=>{if(!r.ok)throw new Error(u);return r.json()});
const [mp,mt,sl,tt,pf,ft]=await Promise.all(["data/mapel.json","data/materi.json","data/soal.json","data/title.json","data/profil.json","data/fitur.json"].map(get));
D=Object.fromEntries(Object.entries(mp).map(([k,v])=>[k,v.map(o=>[o.nama,o.ikon,o.materi,o.warna])]));
TP=mt;
B=Object.fromEntries(Object.entries(sl).map(([k,v])=>[k,v.map(o=>[o.tanya,o.pilihan,o.jawaban,o.penjelasan])]));
TL=tt.map(o=>[o.level,o.nama]);AV=pf.avatar;CL=pf.warna;
renderFitur(ft);
}catch(e){
document.body.insertAdjacentHTML("afterbegin",'<p class="err" role="alert">Data gagal dimuat. Jalankan lewat Live Server atau buka dari alamat Vercel, jangan klik dua kali file index.html.</p>');
return;
}
function renderFitur(a){
const ul=document.getElementById("fl");
ul.replaceChildren(...a.map(f=>{const li=document.createElement("li"),e=document.createElement("span"),d=document.createElement("div"),b=document.createElement("b"),s=document.createElement("span");e.className="e";e.textContent=f.ikon;b.textContent=f.judul;s.className="d";s.textContent=f.deskripsi;d.append(b,s);li.append(e,d);return li}));
}

/* ===== 1. Daftar kelas dan mapel ===== */
const tabs=document.getElementById("tabs"),gr=document.getElementById("gr");
function show(k){
tabs.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k));
gr.innerHTML=D[k].map(([n,e,m,c])=>`<button class="card" style="--c:${c}"><div class="ico">${e}</div><h3>${n}</h3><p>${m} materi dan ${Math.round(m/2)} kuis. Klik untuk lihat materi.</p></button>`).join("");
gr.querySelectorAll(".card").forEach((b,j)=>b.onclick=()=>openSj(k,j));
}
Object.keys(D).forEach(k=>{const b=document.createElement("button");b.textContent=k;b.dataset.k=k;b.onclick=()=>show(k);tabs.appendChild(b)});
show("SD");

/* ===== 2. Kuis harian ===== */
const KEYS=Object.keys(B),qb=document.getElementById("qb"),cats=document.getElementById("cats"),st=document.getElementById("st");
let cat="Semua",R=[],i=0,s=0;
const DK="edukita-"+new Date().toLocaleDateString("sv");
const shuf=a=>{a=[...a];for(let j=a.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a};
const load=()=>{try{return JSON.parse(localStorage.getItem(DK))||{n:0,b:0}}catch(e){return{n:0,b:0}}};
function stat(){const d=load();st.textContent=d.n?`Hari ini kamu sudah ${d.n} kali main, skor terbaik ${d.b} dari 5.`:"Belum ada kuis hari ini. Yuk mulai!"}
function save(){const d=load();d.n++;d.b=Math.max(d.b,s);try{localStorage.setItem(DK,JSON.stringify(d))}catch(e){}stat();Auth.score(s)}
function newRound(){
const pool=(cat==="Semua"?KEYS:[cat]).flatMap(k=>B[k].map(x=>({m:k,q:x[0],o:x[1],a:x[2],e:x[3]})));
R=shuf(pool).slice(0,5).map(q=>{const o=shuf(q.o.map((t,j)=>({t,c:j===q.a})));return{...q,o:o.map(x=>x.t),a:o.findIndex(x=>x.c)}});
i=0;s=0;quiz();
}
function quiz(){
const n=R.length;
if(i>=n){
save();
qb.innerHTML=`<div class="top"><span class="mu">Selesai</span><span class="badge">${s} dari ${n}</span></div><div class="pb"><b style="width:100%"></b></div><h3>${s===n?"Sempurna! 🎉":s>=n-2?"Keren, hampir sempurna! 👏":"Terus semangat! 💪"}</h3><p class="mu" style="margin:8px 0 18px">Kamu menjawab benar ${s} dari ${n} soal. Soal berikutnya akan diacak ulang.</p><div id="xpg"></div><button class="btn y" id="rs">Main lagi dengan soal baru</button>`;
document.getElementById("rs").onclick=newRound;showXp();
return;
}
const c=R[i];
qb.innerHTML=`<div class="top"><span class="mu">${c.m}, soal ${i+1} dari ${n}</span><span class="badge">Skor ${s}</span></div><div class="pb"><b style="width:${i/n*100}%"></b></div><h3>${c.q}</h3><div class="opts">${c.o.map((t,k)=>`<button class="opt" data-k="${k}">${t}</button>`).join("")}</div><div id="ex"></div>`;
const ob=qb.querySelectorAll(".opt");
ob.forEach(e=>e.onclick=()=>{
const k=+e.dataset.k,ok=k===c.a;if(ok)s++;
ob.forEach((x,j)=>{x.disabled=true;if(j===c.a)x.classList.add("ok");else if(j===k)x.classList.add("no")});
document.getElementById("ex").innerHTML=`<div class="exp${ok?"":" bad"}"><b>${ok?"Benar!":"Belum tepat."}</b> ${c.e}</div><button class="btn sm" id="nx">${i+1<n?"Soal berikutnya":"Lihat hasil"}</button>`;
const nx=document.getElementById("nx");nx.focus();nx.onclick=()=>{i++;quiz()};
});
}
["Semua",...KEYS].forEach(k=>{const b=document.createElement("button");b.textContent=k;b.dataset.k=k;b.onclick=()=>{cat=k;cats.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.k===k));newRound()};cats.appendChild(b)});
cats.firstChild.setAttribute("aria-pressed","true");
newRound();stat();

/* ===== 3. Autentikasi dan database. Konfigurasi Supabase ada di js/config.js, skema tabel di database/schema.sql ===== */
const SB=!!(CFG.supabaseUrl&&CFG.supabaseKey);
const $=id=>document.getElementById(id);
const LS={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
async function hash(pw,salt){const te=new TextEncoder(),k=await crypto.subtle.importKey("raw",te.encode(pw),"PBKDF2",false,["deriveBits"]);return hex(await crypto.subtle.deriveBits({name:"PBKDF2",salt:te.encode(salt),iterations:100000,hash:"SHA-256"},k,256))}
async function api(p,o,tok){const r=await fetch(CFG.supabaseUrl+p,{...o,headers:{apikey:CFG.supabaseKey,"Content-Type":"application/json",...(tok?{Authorization:"Bearer "+tok}:{}),...((o&&o.h)||{})}});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.msg||j.error_description||j.message||"Terjadi kesalahan");return j}
const Auth={user:null,
map(u){const m=u.user_metadata||{};return{id:u.id,email:u.email,name:m.name||u.email,best:m.best||0,n:m.n||0,p:m.prof||{}}},
async init(){if(SB){const t=LS.get("ek-tok",null);if(t){try{this.user=this.map(await api("/auth/v1/user",{},t));await this.loadRow()}catch(e){LS.set("ek-tok",null)}}}else{const id=LS.get("ek-sess",null),u=LS.get("ek-users",{})[id];if(u)this.user={email:id,name:u.name,best:u.best||0,n:u.n||0}}},
async signup(name,email,pw){
if(SB){const j=await api("/auth/v1/signup",{method:"POST",body:JSON.stringify({email,password:pw,data:{name}})});if(j.access_token){LS.set("ek-tok",j.access_token);this.user=this.map(j.user);await this.saveRow();return"ok"}return"confirm"}
const U=LS.get("ek-users",{});if(U[email])throw new Error("Email ini sudah terdaftar. Silakan masuk.");
const salt=crypto.randomUUID();U[email]={name,salt,h:await hash(pw,salt),best:0,n:0};LS.set("ek-users",U);LS.set("ek-sess",email);this.user={email,name,best:0,n:0};return"ok"},
async login(email,pw){
if(SB){const j=await api("/auth/v1/token?grant_type=password",{method:"POST",body:JSON.stringify({email,password:pw})});LS.set("ek-tok",j.access_token);this.user=this.map(j.user);await this.loadRow();return}
const u=LS.get("ek-users",{})[email];if(!u||await hash(pw,u.salt)!==u.h)throw new Error("Email atau password salah.");
LS.set("ek-sess",email);this.user={email,name:u.name,best:u.best||0,n:u.n||0}},
async reset(email,pw){
if(SB){await api("/auth/v1/recover",{method:"POST",body:JSON.stringify({email})});return"Tautan reset password sudah dikirim ke email kamu."}
const U=LS.get("ek-users",{});if(!U[email])throw new Error("Email belum terdaftar.");U[email].h=await hash(pw,U[email].salt);LS.set("ek-users",U);return"Password berhasil diganti. Silakan masuk."},
logout(){if(SB){const t=LS.get("ek-tok",null);if(t)api("/auth/v1/logout",{method:"POST"},t).catch(()=>{});LS.set("ek-tok",null)}else LS.set("ek-sess",null);this.user=null},
async loadRow(){const u=this.user,t=LS.get("ek-tok",null);try{const a=await api(`/rest/v1/profiles?id=eq.${u.id}&select=*`,{},t);if(a[0]){const r=a[0];u.name=r.name||u.name;u.best=r.best||0;u.n=r.n||0;u.p={xp:r.xp||0,av:r.avatar,col:r.color,bio:r.bio,ti:r.title}}else await this.saveRow()}catch(e){}},
async saveRow(){const u=this.user,p=u.p||{};await api("/rest/v1/profiles",{method:"POST",h:{Prefer:"resolution=merge-duplicates,return=minimal"},body:JSON.stringify({id:u.id,name:u.name,bio:p.bio||null,avatar:p.av||null,color:p.col||null,title:p.ti||null,xp:p.xp||0,best:u.best,n:u.n,updated_at:new Date().toISOString()})},LS.get("ek-tok",null))},
async board(){if(SB)return api("/rest/v1/profiles?select=id,name,bio,avatar,color,title,xp&order=xp.desc&limit=500",{});
const P=LS.get("ek-prof",{});return Object.entries(LS.get("ek-users",{})).map(([e,u])=>{const p=P[e]||{};return{id:e,name:u.name,bio:p.bio,avatar:p.av,color:p.col,title:p.ti,xp:p.xp||0}}).sort((a,b)=>b.xp-a.xp)},
async score(sc){const u=this.user;if(!u)return;u.n++;u.best=Math.max(u.best,sc);u.p=u.p||{};const L0=lv(u.p.xp).L,g=gain(sc);u.p.xp=(u.p.xp||0)+g;const L1=lv(u.p.xp).L;u.p.last={g,up:L1>L0,L:L1};
try{if(SB)await api("/auth/v1/user",{method:"PUT",body:JSON.stringify({data:{name:u.name,best:u.best,n:u.n,prof:u.p}})},LS.get("ek-tok",null));else{const U=LS.get("ek-users",{});if(U[u.email]){U[u.email].best=u.best;U[u.email].n=u.n;LS.set("ek-users",U)}}}catch(e){}if(SB)await Auth.saveRow();else persistP(u);renderRank()}};

/* ===== 4. Jendela masuk, daftar, dan profil ===== */
const dlg=$("dlg"),form=$("af"),msg=$("am");
const TT={masuk:"Masuk ke EduKita",daftar:"Buat akun baru",lupa:"Lupa password",profil:"Profil kamu",edit:"Edit profil"};
const BT={masuk:"Masuk",daftar:"Buat akun",lupa:SB?"Kirim tautan reset":"Ganti password"};
let mode="masuk";
function say(t,ok){msg.textContent=t;msg.className=ok?"am ok":"am"}
function setMode(m){
mode=m;$("dt").textContent=TT[m];
dlg.querySelectorAll("[data-v]").forEach(e=>e.hidden=!e.dataset.v.split(" ").includes(m));
dlg.querySelectorAll(".atabs button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.m===m));
$("sbm").hidden=m==="profil"||m==="edit";$("sbm").textContent=BT[m]||"";
$("pw").autocomplete=m==="daftar"?"new-password":"current-password";
if(SB)$("npf").hidden=true;
if(m==="profil")renderP();if(m==="edit")fillEdit();
if(m==="profil"){const u=Auth.user;$("pi").replaceChildren(...[u.name,u.email,`Skor kuis terbaik: ${u.best} dari 5`,`Total kuis dimainkan: ${u.n}`].map((t,j)=>{const p=document.createElement("p");p.textContent=t;if(j===0)p.style.fontWeight="800";return p}))}
}
function openDlg(m){say("");setMode(m);if(!dlg.open)dlg.showModal()}
function ui(){const u=Auth.user;$("ga").hidden=!!u;$("gu").hidden=!u;if(u){if(!u.p)u.p=SB?{}:(LS.get("ek-prof",{})[u.email]||{});const d=prof(u);$("un").textContent=`${u.name.split(" ")[0]} (Lv ${d.l.L})`;$("av").textContent=d.av;$("av").style.background=d.col}}
document.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>openDlg(b.dataset.open));
dlg.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{say("");setMode(b.dataset.m)});
$("pf").onclick=()=>openDlg("profil");
$("dx").onclick=()=>dlg.close();
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
$("lo").onclick=()=>{Auth.logout();ui();dlg.close()};
$("tp").onclick=()=>{const t=$("pw").type==="password";$("pw").type=$("pw2").type=t?"text":"password";$("tp").textContent=t?"Sembunyikan":"Lihat"};
$("pw").oninput=()=>{const v=$("pw").value;let c=0;if(v.length>=8)c++;if(/[A-Z]/.test(v)&&/[a-z]/.test(v))c++;if(/\d/.test(v))c++;if(/[^A-Za-z0-9]/.test(v))c++;const b=$("sb");b.style.width=c*25+"%";b.style.background=c<3?"var(--coral)":c<4?"var(--yellow)":"var(--mint)"};
$("md").textContent=SB?"Akun disimpan di database Supabase.":"Mode demo: akun hanya tersimpan di browser ini. Isi CFG di kode untuk memakai database Supabase.";
form.onsubmit=async e=>{
e.preventDefault();say("");if(mode==="edit")return saveEdit();
const f=new FormData(form),name=(f.get("name")||"").trim(),email=(f.get("email")||"").trim().toLowerCase(),pw=f.get("pw")||"",np=f.get("np")||"";
if(!/^\S+@\S+\.\S+$/.test(email))return say("Format email belum benar.");
if(mode==="daftar"){if(name.length<2)return say("Isi nama lengkap kamu.");if(pw.length<8)return say("Password minimal 8 karakter.");if(pw!==f.get("pw2"))return say("Konfirmasi password tidak sama.");if(!f.get("ok"))return say("Centang persetujuan dulu.")}
if(mode==="masuk"&&!pw)return say("Isi password kamu.");
if(mode==="lupa"&&!SB&&np.length<8)return say("Password baru minimal 8 karakter.");
const btn=$("sbm");btn.disabled=true;
try{
if(mode==="daftar"){const r=await Auth.signup(name,email,pw);if(r==="confirm"){setMode("masuk");say("Akun dibuat. Cek email untuk konfirmasi, lalu masuk.",1)}else{form.reset();ui();dlg.close()}}
else if(mode==="masuk"){await Auth.login(email,pw);form.reset();ui();dlg.close()}
else{const t=await Auth.reset(email,np);if(!SB)setMode("masuk");say(t,1)}
}catch(x){say(x.message==="Failed to fetch"?"Tidak bisa terhubung ke database.":x.message||"Terjadi kesalahan, coba lagi.")}
btn.disabled=false};
/* ===== 5. Level, XP, title, dan avatar ===== */
const lv=x=>{let L=1,r=x||0;while(L<100&&r>=30+6*L){r-=30+6*L;L++}return{L,cur:r,need:L<100?30+6*L:0}};
const gain=sc=>10+20*sc+(sc===5?50:0);
const prof=u=>{const p=u.p||{},l=lv(p.xp),un=TL.filter(t=>t[0]<=l.L),t=un.find(t=>t[1]===p.ti)||un[un.length-1];return{p,l,t:t[1],av:AV.includes(p.av)?p.av:AV[0],col:CL.includes(p.col)?p.col:CL[0]}};
function persistP(u){const U=LS.get("ek-prof",{});U[u.email]=u.p;LS.set("ek-prof",U)}
function renderP(){
const u=Auth.user,d=prof(u),pc=$("pc");
pc.innerHTML=`<div class="pcard"><div class="bigav"></div><div><b class="pn"></b><div class="pt"></div></div></div><p class="pbio"></p><div class="lvl"><span class="badge">Level ${d.l.L} dari 100</span><span class="mu">${d.l.need?d.l.cur+" dari "+d.l.need+" XP":"Level maksimal"}</span></div><div class="pb"><b style="width:${d.l.need?d.l.cur/d.l.need*100:100}%"></b></div><p class="mu">Skor terbaik ${u.best} dari 5, ${u.n} kuis dimainkan, total ${d.p.xp||0} XP.</p><button type="button" class="btn sm y" id="ed">Edit profil</button>`;
const a=pc.querySelector(".bigav");a.textContent=d.av;a.style.background=d.col;
pc.querySelector(".pn").textContent=u.name;pc.querySelector(".pt").textContent=d.t;pc.querySelector(".pbio").textContent=d.p.bio||"";
$("ed").onclick=()=>{say("");setMode("edit")};
}
let eav,ecl;
function pick(box,arr,cur,paint,set){box.replaceChildren(...arr.map(v=>{const b=document.createElement("button");b.type="button";b.className="opb";paint(b,v);b.setAttribute("aria-pressed",v===cur);b.onclick=()=>{set(v);box.querySelectorAll(".opb").forEach(x=>x.setAttribute("aria-pressed",x===b))};return b}))}
function fillEdit(){
const u=Auth.user,d=prof(u);eav=d.av;ecl=d.col;$("en").value=u.name;$("eb").value=d.p.bio||"";
pick($("eav"),AV,eav,(b,v)=>{b.textContent=v;b.setAttribute("aria-label","Avatar "+v)},v=>eav=v);
pick($("ecl"),CL,ecl,(b,v)=>{b.style.background=v;b.setAttribute("aria-label","Warna "+v)},v=>ecl=v);
$("et").replaceChildren(...TL.map(t=>{const o=document.createElement("option"),ok=t[0]<=d.l.L;o.value=t[1];o.disabled=!ok;o.textContent=ok?t[1]:`🔒 ${t[1]} (Level ${t[0]})`;return o}));
$("et").value=d.t;
}
async function saveEdit(){
const u=Auth.user,name=$("en").value.trim();
if(name.length<2)return say("Nama minimal 2 huruf.");
u.name=name;u.p=u.p||{};Object.assign(u.p,{bio:$("eb").value.trim().slice(0,80),av:eav,col:ecl,ti:$("et").value});
const b=$("sv");b.disabled=true;
try{
if(SB)await Auth.saveRow();
else{const U=LS.get("ek-users",{});if(U[u.email]){U[u.email].name=u.name;LS.set("ek-users",U)}persistP(u)}
ui();renderRank();setMode("profil");say("Profil tersimpan.",1);
}catch(x){say("Gagal menyimpan, coba lagi.")}
b.disabled=false;
}
function showXp(){
const b=$("xpg"),u=Auth.user;if(!b)return;
if(!u){b.innerHTML='<p class="mu" style="margin-bottom:14px">Masuk atau daftar untuk mengumpulkan XP dan naik level.</p>';return}
const l=u.p&&u.p.last;if(!l)return;ui();
const p=document.createElement("p");p.style.cssText="margin:0 0 14px;font-weight:700";p.textContent=`+${l.g} XP${l.up?`, naik ke Level ${l.L}! 🎉`:""}`;b.replaceChildren(p);
}
$("sv").onclick=saveEdit;
$("cx").onclick=()=>{say("");setMode("profil")};
/* ===== 6. Papan peringkat dan pencarian pelajar ===== */
let RK=[],rkN=10;
async function renderRank(){
try{RK=await Auth.board()}catch(e){RK=[]}
RK.forEach(r=>r.rank=1+RK.filter(o=>o.xp>r.xp).length);
const u=Auth.user,id=u&&(SB?u.id:u.email),me=RK.find(r=>r.id===id);
$("rme").textContent=me?`Peringkatmu: #${me.rank} dari ${RK.length} pelajar`:(u?"":"Masuk untuk melihat peringkatmu.");
drawRank();
}
function drawRank(){
const q=$("rq").value.trim().toLowerCase(),u=Auth.user,id=u&&(SB?u.id:u.email);
const all=q?RK.filter(r=>(r.name||"").toLowerCase().includes(q)):RK,a=all.slice(0,rkN);
$("rmore").hidden=all.length<=rkN;
$("rk").replaceChildren(...(a.length?a:[0]).map(r=>{
const li=document.createElement("li");
if(!r){li.className="e";li.textContent=q?"Tidak ada pelajar dengan nama itu.":"Belum ada peringkat. Daftar, main kuis, dan jadilah yang pertama!";return li}
const l=lv(r.xp).L,av=document.createElement("span"),nm=document.createElement("div"),b=document.createElement("b"),s=document.createElement("small"),x=document.createElement("b");
av.className="ra";av.textContent=AV.includes(r.avatar)?r.avatar:AV[0];av.style.background=CL.includes(r.color)?r.color:CL[0];
nm.className="rn";b.textContent=r.name;s.textContent=r.title||TL.filter(t=>t[0]<=l).pop()[1];nm.append(b,s);
x.textContent=`Lv ${l}, ${r.xp} XP`;li.append(av,nm,x);
li.dataset.r=r.rank;li.tabIndex=0;if(r.id===id)li.classList.add("me");
li.onclick=()=>openUser(r);li.onkeydown=e=>{if(e.key==="Enter")openUser(r)};
return li}));
}
function openUser(r){
const l=lv(r.xp),b=$("usb"),t=r.title||TL.filter(x=>x[0]<=l.L).pop()[1];
b.innerHTML=`<div class="pcard"><div class="bigav"></div><div><b class="pn" id="usn"></b><div class="pt"></div></div></div><p class="pbio"></p><div class="lvl"><span class="badge">Level ${l.L} dari 100</span><span class="mu">Peringkat #${r.rank}</span></div><div class="pb"><b style="width:${l.need?l.cur/l.need*100:100}%"></b></div><p class="mu">Total ${r.xp} XP</p>`;
const a=b.querySelector(".bigav");a.textContent=AV.includes(r.avatar)?r.avatar:AV[0];a.style.background=CL.includes(r.color)?r.color:CL[0];
b.querySelector(".pn").textContent=r.name;b.querySelector(".pt").textContent=t;b.querySelector(".pbio").textContent=r.bio||"Belum ada bio.";
$("us").showModal();
}
$("usx").onclick=()=>$("us").close();
$("us").onclick=e=>{if(e.target===$("us"))$("us").close()};
$("rq").oninput=()=>{rkN=10;drawRank()};
$("rmore").onclick=()=>{rkN+=10;drawRank()};
Auth.init().then(()=>{ui();renderRank()});

/* ===== 7. Jendela materi per mapel ===== */
const QC=(n,k)=>/^SMK /.test(k)?k.slice(4):/Matematika/.test(n)?"Matematika":/Bahasa/.test(n)?"Bahasa":/^(IPA|Fisika|Kimia|Biologi)/.test(n)?"IPA":/^(IPS|Ekonomi)/.test(n)?"IPS":"Umum";
let sjc;
function openSj(k,j){
const [n,e,m,c]=D[k][j];sjc=QC(n,k);
$("sjico").textContent=e;$("sjico").style.background=c;$("sjt").textContent=n;
$("sjs").textContent=`Jenjang ${k}, ${m} materi dan ${Math.round(m/2)} kuis`;
$("sjl").replaceChildren(...(TP[n+":"+k]||TP[n]||[]).map(t=>{const li=document.createElement("li");li.textContent=t;return li}));
$("sjgo").textContent="Latihan soal "+sjc;
$("sj").showModal();
}
$("sjx").onclick=()=>$("sj").close();
$("sj").onclick=e=>{if(e.target===$("sj"))$("sj").close()};
$("sjgo").onclick=()=>{$("sj").close();cat=sjc;cats.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.k===sjc));newRound();document.getElementById("top").scrollIntoView({behavior:"smooth"})};

/* ===== 8. Tema terang dan gelap ===== */
const r=document.documentElement,tg=document.getElementById("tg");
const isDark=()=>r.dataset.theme?r.dataset.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const paint=()=>{tg.textContent=isDark()?"☀️":"🌙"};
tg.onclick=()=>{r.dataset.theme=isDark()?"light":"dark";paint()};
paint();
})();
