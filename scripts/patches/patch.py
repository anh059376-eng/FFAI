import re
p='demo_tpl.html'
s=open(p,encoding='utf-8').read()
def R(a,b,cnt=1):
    global s
    if a not in s: raise SystemExit("MISSING: "+a[:80])
    s=s.replace(a,b,cnt)

# ---------- defs + floating background ----------
DEFS='''<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<linearGradient id="gv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DDD6FF"/><stop offset="1" stop-color="#9483F2"/></linearGradient>
<linearGradient id="gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C3D3FF"/><stop offset="1" stop-color="#7491EC"/></linearGradient>
<linearGradient id="gp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFD0D9"/><stop offset="1" stop-color="#EE8099"/></linearGradient>
<linearGradient id="gm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C9F3E4"/><stop offset="1" stop-color="#62C3A7"/></linearGradient>
<linearGradient id="go" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFDCC8"/><stop offset="1" stop-color="#F3946D"/></linearGradient>
<linearGradient id="gy" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF0BA"/><stop offset="1" stop-color="#F2BE45"/></linearGradient>
<linearGradient id="gc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E9E2F4"/></linearGradient>
<linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8B7CF6" stop-opacity=".38"/><stop offset="1" stop-color="#8B7CF6" stop-opacity="0"/></linearGradient>
<linearGradient id="gauge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7CCBA2"/><stop offset=".55" stop-color="#F5C451"/><stop offset="1" stop-color="#EE8099"/></linearGradient>
<filter id="clay" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="1.6" flood-color="#4C3C8C" flood-opacity=".28"/></filter>
</defs></svg>
<div class="blobs" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i><i class="b4"></i><span class="orb o1"></span><span class="orb o2"></span><span class="orb o3"></span></div>
<div id="root"></div>'''
R('<div id="root"></div>',DEFS)

# ---------- CSS ----------
CSS='''
/* ===== Icon 3D, KPI kiểu neumorphism và chuyển động ===== */
.ic3{display:block;flex:none;overflow:visible;transition:transform .45s cubic-bezier(.34,1.56,.64,1)}
nav a>span:first-child{width:34px;height:34px;background:transparent!important;box-shadow:none!important}
nav a:hover .ic3,nav a[aria-current="page"] .ic3{transform:translateY(-2px) rotate(-8deg) scale(1.1)}
.card:hover>.chip .ic3,.kpi:hover .ic3{transform:translateY(-3px) rotate(-6deg) scale(1.08)}
.chip{width:46px;height:46px;border-radius:16px;display:grid;place-items:center;background:var(--glass-hi);border:1px solid var(--line);box-shadow:inset 0 1px 2px rgba(255,255,255,.8),0 8px 18px -10px rgba(76,60,140,.45)}
.ph{display:flex;align-items:center;gap:14px}.ph h1{margin:0}
.kpi{display:flex;flex-direction:column;gap:2px;position:relative;overflow:hidden}
.kpi .top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px}
.kpi .spark{position:absolute;right:0;bottom:0;width:55%;height:46px;opacity:.9;pointer-events:none}
.card{transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}
.card:hover{transform:translateY(-3px);box-shadow:0 26px 60px -26px rgba(76,60,140,.45),0 2px 6px rgba(76,60,140,.06)}
.hero::before{display:none}
.hero .heroic{grid-row:span 2;animation:bob 4.5s ease-in-out infinite}
.rings{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;text-align:center}
.ring{position:relative;width:100%;max-width:120px;margin:0 auto}
.ring b{position:absolute;inset:0;display:grid;place-items:center;font-size:1.15rem;font-variant-numeric:tabular-nums}
.ring svg{display:block;width:100%;height:auto;transform:rotate(-90deg)}
.ring .trk{stroke:var(--hair)}
.ring .val{stroke-linecap:round}
.rings .nm{font-size:.82rem;color:var(--muted);margin-top:6px;display:flex;flex-direction:column;align-items:center;gap:4px}
.gaugebox{display:grid;grid-template-columns:minmax(0,220px) minmax(0,1fr);gap:22px;align-items:center}
.gauge{position:relative;text-align:center}
.gauge svg{width:100%;height:auto;display:block;overflow:visible}
.gauge .needle{transform-origin:100px 100px;transition:transform 1.2s cubic-bezier(.2,.9,.2,1.15)}
.gauge .gv{position:absolute;left:0;right:0;bottom:2px;font-size:1.5rem;font-weight:800}
.dots{display:flex;gap:5px;margin:2px 0 8px}.dots i{width:7px;height:7px;border-radius:50%}
.btn.pri{position:relative;overflow:hidden}
.btn.pri::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,.55) 50%,transparent 70%);transform:translateX(-120%)}
.btn.pri:hover::after{animation:shine .9s ease}
.btn{transition:transform .25s cubic-bezier(.34,1.56,.64,1)}.btn:active{transform:scale(.96)}
.btn .ic3,.alert .ic3,h3 .ic3,.tabs .ic3{display:inline-block;vertical-align:-6px;margin-right:6px}
.alert{display:flex;gap:10px;align-items:flex-start}.alert .ic3{margin:0}
.tabs button{display:inline-flex;align-items:center}
.blobs{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.blobs i{position:absolute;border-radius:50%;filter:blur(50px);opacity:.75}
.blobs .b1{width:44vmax;height:44vmax;left:-12vmax;top:-14vmax;background:var(--blob1);animation:drift1 22s ease-in-out infinite alternate}
.blobs .b2{width:38vmax;height:38vmax;right:-10vmax;top:-6vmax;background:var(--blob3);animation:drift2 26s ease-in-out infinite alternate}
.blobs .b3{width:46vmax;height:46vmax;right:-8vmax;bottom:-20vmax;background:var(--blob2);animation:drift1 30s ease-in-out infinite alternate-reverse}
.blobs .b4{width:34vmax;height:34vmax;left:-6vmax;bottom:-12vmax;background:var(--blob4);animation:drift2 24s ease-in-out infinite alternate-reverse}
.orb{position:absolute;border-radius:50%;box-shadow:0 18px 30px -12px rgba(76,60,140,.45)}
.orb.o1{width:34px;height:34px;left:44%;top:14%;background:radial-gradient(circle at 32% 30%,#fff 0 8%,#F7C0A8 30%,#E08A68 100%);animation:bob 6s ease-in-out infinite}
.orb.o2{width:22px;height:22px;right:7%;top:56%;background:radial-gradient(circle at 32% 30%,#fff 0 8%,#A8DDE2 30%,#4FA9B5 100%);animation:bob 7.5s ease-in-out infinite reverse}
.orb.o3{width:28px;height:28px;left:20%;bottom:9%;background:radial-gradient(circle at 32% 30%,#fff 0 8%,#D6CEFF 30%,#8B7CF6 100%);animation:bob 8s ease-in-out infinite}
body::after{display:none}
@keyframes drift1{to{transform:translate(8vmax,6vmax) scale(1.08)}}
@keyframes drift2{to{transform:translate(-7vmax,5vmax) scale(.94)}}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes rise{from{opacity:0;transform:translateY(22px) scale(.98)}to{opacity:1;transform:none}}
@keyframes pop{0%{opacity:0;transform:scale(.6) rotate(-14deg)}70%{transform:scale(1.12) rotate(4deg)}100%{opacity:1;transform:none}}
@keyframes growY{from{transform:scaleY(0)}}
@keyframes draw{from{stroke-dashoffset:1}}
@keyframes ringIn{from{stroke-dasharray:0 100}}
@keyframes fillIn{from{width:0}}
@keyframes fadeIn{from{opacity:0}}
@keyframes shine{to{transform:translateX(120%)}}
@keyframes msgIn{from{opacity:0;transform:translateY(10px) scale(.96)}}
@keyframes wiggle{0%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}40%{transform:rotate(11deg)}60%{transform:rotate(-7deg)}80%{transform:rotate(4deg)}}
.anim .wrap>*{animation:rise .65s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0)*70ms)}
.anim .grid>.card{animation:rise .6s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0)*70ms + 120ms)}
.anim .chip .ic3,.anim .kpi .ic3,.anim .ph .ic3{animation:pop .7s cubic-bezier(.34,1.56,.64,1) both;animation-delay:calc(var(--i,0)*70ms + 200ms)}
.anim rect.grow{transform-box:fill-box;transform-origin:50% 100%;animation:growY .9s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--d,0)*35ms + 250ms)}
.anim .drawline{stroke-dasharray:1;stroke-dashoffset:0;animation:draw 1.8s ease-out both .3s}
.anim .areafill{animation:fadeIn 1.2s ease both 1s}
.anim .ring .val{animation:ringIn 1.3s cubic-bezier(.2,.8,.2,1) both .3s}
.anim .meter .fill,.anim .bar>div,.anim .hbar>div{animation:fillIn 1.2s cubic-bezier(.2,.8,.2,1) both .3s}
.msg.new{animation:msgIn .45s cubic-bezier(.34,1.56,.64,1) both}
nav a .cnt{animation:wiggle 1.4s ease 1s 2}
.toast{animation:msgIn .35s ease both}
.hbar{height:9px;background:var(--hair);border-radius:6px;overflow:hidden;margin-top:4px}.hbar>div{height:100%;border-radius:6px}
@media (max-width:900px){.gaugebox{grid-template-columns:1fr}.gauge{max-width:240px;margin:0 auto}.rings{gap:6px}.blobs .orb{display:none}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
'''
R('@media (prefers-reduced-motion:reduce){*{transition:none!important}}\n</style>','@media (prefers-reduced-motion:reduce){*{transition:none!important}}'+CSS+'</style>')

# ---------- icons library ----------
R('// ===== Quy tắc (bản chuyển từ core/rules.py) =====', open('parts/icons.js',encoding='utf-8').read()+'\n// ===== Quy tắc (bản chuyển từ core/rules.py) =====')

# ---------- nav icon keys ----------
for a,b in [('"tong-quan","🏠"','"tong-quan","home"'),('"tro-ly","💬"','"tro-ly","chat"'),('"cho-duyet","✋"','"cho-duyet","check"'),('"so-sach","📚"','"so-sach","ledger"'),
            ('"giao-dich","🧾"','"giao-dich","receipt"'),('"nhac-viec","⏰"','"nhac-viec","bell"'),('"hoi-dap","⚖️"','"hoi-dap","law"'),('"cai-dat","⚙️"','"cai-dat","gear"'),
            ('"quan-tri","🛡️"','"quan-tri","shield"'),('"van-ban","📜"','"van-ban","doc"'),('"quy-tac","🧩"','"quy-tac","sliders"'),('"nhat-ky","📋"','"nhat-ky","clip"')]:
    s=s.replace(a,b)
R('<a href="#${k}" ${k===cur?\'aria-current="page"\':""}><span>${ic}</span>','<a href="#${k}" ${k===cur?\'aria-current="page"\':""}><span>${ic3(ic)}</span>')
R('function ic(n,s=28,cls=""){','function ic3(n){ return ic(n,30); }\nfunction ic(n,s=28,cls=""){')

# ---------- page headers ----------
def H(emo,icon,title):
    R(f'<h1>{emo} {title}</h1>', f'<div class="ph"><span class="chip">${{ic("{icon}",30)}}</span><h1>{title}</h1></div>')
H('💬','chat','Trợ lý ghi sổ'); H('✋','check','Chờ duyệt'); H('📚','ledger','Sổ sách'); H('🧾','receipt','Tất cả giao dịch'); H('⏰','bell','Nhắc việc')
H('⚖️','law','Hỏi đáp quy định'); H('⚙️','gear','Cài đặt'); H('🛡️','shield','Bảng điều khiển quản trị'); H('📜','doc','Văn bản pháp lý'); H('🧩','sliders','Quy tắc phân loại'); H('📋','clip','Nhật ký hoạt động')
# other emojis
R('<div class="alert a-ok">🎉 Không còn khoản nào cần duyệt.</div>','<div class="alert a-ok">${ic("check",26)}<span>Không còn khoản nào cần duyệt.</span></div>')
R('<button class="btn pri" data-ghi="${t.id}">✅ Ghi sổ</button>','<button class="btn pri" data-ghi="${t.id}">Ghi sổ</button>')
R('[["s1a","📗 Sổ doanh thu (S1a-HKD)"],["cp","📙 Sổ chi phí"],["dx","🔎 Chi tiết đối soát"],["th","🗓️ Tổng hợp theo tháng"]].map(([k,v])=>`<button role="tab" aria-selected="${TAB_SO===k}" data-tabso="${k}">${v}</button>`)',
  '[["s1a","ledger","Sổ doanh thu (S1a-HKD)"],["cp","box","Sổ chi phí"],["dx","search","Chi tiết đối soát"],["th","cal","Tổng hợp theo tháng"]].map(([k,i,v])=>`<button role="tab" aria-selected="${TAB_SO===k}" data-tabso="${k}">${ic(i,22)}${v}</button>`)')
R('data-act="themnhac">➕ Thêm</button>','data-act="themnhac">${ic("plus",20)}Thêm</button>')
R('aria-label="Xóa">🗑️</button>','aria-label="Xóa">${ic("trash",20)}</button>')
R('<div class="alert a-warn">📭 Chưa có văn bản quy định nào.','<div class="alert a-warn">${ic("doc",26)}<span>Chưa có văn bản quy định nào.')
R('Đăng xuất rồi vào bằng mật khẩu <b>admin</b> để thử.</div>','Đăng xuất rồi vào bằng mật khẩu <b>admin</b> để thử.</span></div>')
R('<details style="margin:6px 0"><summary>📄 ','<details style="margin:6px 0"><summary>')
R('<div class="alert a-warn">📴 <b>Chế độ ngoại tuyến (bản demo).</b>','<div class="alert a-warn">${ic("lock",26)}<span><b>Chế độ ngoại tuyến (bản demo).</b>')
R('giọng nói và tóm tắt hỏi đáp.</div>','giọng nói và tóm tắt hỏi đáp.</span></div>')
R('<div class="alert a-bad">📭 <b>Thiếu dữ liệu pháp lý.</b> Hỏi đáp chưa có văn bản gốc nào. Vào Văn bản pháp lý để nạp.</div>','<div class="alert a-bad">${ic("stop",26)}<span><b>Thiếu dữ liệu pháp lý.</b> Hỏi đáp chưa có văn bản gốc nào. Vào Văn bản pháp lý để nạp.</span></div>')
R('<span>📄 <b>${esc(f.ten)}</b>','<span class="row" style="flex-wrap:nowrap">${ic("doc",28)}<span><b>${esc(f.ten)}</b>')
R('.length} đoạn</span><button class="btn sm" data-xoavb','.length} đoạn</span></span><button class="btn sm" data-xoavb')
R('<h3>🧑‍💼 Người bán</h3>','<div class="row" style="margin-bottom:8px"><span class="chip">${ic("store",30)}</span><h3 style="margin:0">Người bán</h3></div>')
R('<h3>🛡️ Quản trị viên</h3>','<div class="row" style="margin-bottom:8px"><span class="chip">${ic("shield",30)}</span><h3 style="margin:0">Quản trị viên</h3></div>')
R('${S.role==="quan_tri"?"🛡️ Quản trị hệ thống":"🏪 "+esc(S.cfg.ten||"Hộ kinh doanh")}','<span class="row" style="flex-wrap:nowrap;gap:8px">${S.role==="quan_tri"?ic("shield",24)+"Quản trị hệ thống":ic("store",24)+esc(S.cfg.ten||"Hộ kinh doanh")}</span>')
R('<button class="sidebtn" data-act="logout">Đăng xuất</button>','<button class="sidebtn" data-act="logout">${ic("out",20,"inl")}Đăng xuất</button>')
R('.sidebtn{','.sidebtn .ic3{display:inline-block;vertical-align:-5px;margin-right:6px}\n.sidebtn{')
# chat buttons
R('data-xn="${t.id}:da_ghi:ban_hang">🛍️ Bán hàng</button>','data-xn="${t.id}:da_ghi:ban_hang">${ic("bag",20)}Bán hàng</button>')
R('data-xn="${t.id}:da_ghi:nhap_hang">📦 Nhập hàng</button>','data-xn="${t.id}:da_ghi:nhap_hang">${ic("box",20)}Nhập hàng</button>')
R('data-xn="${t.id}:da_ghi:ca_nhan">👪 Cá nhân</button>','data-xn="${t.id}:da_ghi:ca_nhan">${ic("family",20)}Cá nhân</button>')
R('<div class="who">${m.me?"Bạn":"📒 Trợ lý"}</div>','<div class="who">${m.me?"Bạn":"Trợ lý"}</div>')
R('<div class="msg"><div class="who">📒 Trợ lý</div>','<div class="msg"><div class="who">Trợ lý</div>')
R('<button class="btn pri" data-act="gui">Gửi</button>','<button class="btn pri" data-act="gui" aria-label="Gửi">${ic("send",22)}Gửi</button>')
R('.chatin::before{content:"✦";color:#E7A75B;font-size:1.1rem}','.chatin::before{content:"✦";color:#E7A75B;font-size:1.1rem;animation:bob 3s ease-in-out infinite}')
# mark newest chat messages
R('let c=S.chat.map(m=>`<div class="msg ${m.me?"me":""}">','let c=S.chat.map((m,i)=>`<div class="msg ${m.me?"me":""} ${i>=S.chat.length-2&&NEWMSG?"new":""}">')
R('function gui(text){\n  text=text.trim(); if(!text) return;','let NEWMSG=false;\nfunction gui(text){\n  text=text.trim(); if(!text) return; NEWMSG=true;')

# ---------- bar chart: grow + rounded ----------
R('s+=`<rect x="${x0+j*bw}" y="${a}" width="${bw-2}" height="${Math.max(b-a,1)}" rx="3" fill="${c}"><title>','s+=`<rect class="grow" style="--d:${i}" x="${x0+j*bw}" y="${a}" width="${bw-2}" height="${Math.max(b-a,1)}" rx="${Math.min(5,(bw-2)/2)}" fill="${c}"><title>')
R('<path d="M${pts.map(p=>p.join(",")).join("L")}L${pts.at(-1)[0]},${y(0)}Z" fill="var(--c1)" opacity=".12"/>','<path class="areafill" d="M${pts.map(p=>p.join(",")).join("L")}L${pts.at(-1)[0]},${y(0)}Z" fill="url(#ga)"/>')
R('<polyline points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="var(--c1)" stroke-width="2.5"/>','<polyline class="drawline" pathLength="1" points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="var(--c1)" stroke-width="3" stroke-linejoin="round"/>')
R('<circle cx="${x(HOM_NAY)}" cy="${y(tq.lk)}" r="4.5" fill="var(--c1)"/>','<circle cx="${x(HOM_NAY)}" cy="${y(tq.lk)}" r="9" fill="var(--c1)" opacity=".2"><animate attributeName="r" values="6;12;6" dur="2.4s" repeatCount="indefinite"/></circle><circle cx="${x(HOM_NAY)}" cy="${y(tq.lk)}" r="5" fill="var(--c1)" stroke="#fff" stroke-width="2"/>')

# ---------- render: anim class + stagger + count-up ----------
R('''  root.innerHTML=`<div class="app"><aside>''','''  const doAnim = cur!==LASTPAGE; LASTPAGE=cur;
  root.innerHTML=`<div class="app ${doAnim?"anim":""}"><aside>''')
R('''  const ch=document.getElementById("chat"); if(ch) ch.scrollTop=ch.scrollHeight;''','''  const ch=document.getElementById("chat"); if(ch) ch.scrollTop=ch.scrollHeight;
  NEWMSG=false;
  document.querySelectorAll(".wrap>*").forEach((el,i)=>el.style.setProperty("--i",i));
  document.querySelectorAll(".grid").forEach(g=>[...g.children].forEach((el,i)=>el.style.setProperty("--i",i)));
  document.querySelectorAll("[data-count]").forEach(el=>{ const v=+el.dataset.count, f=el.dataset.fmt||"gon";
    const out=x=>f==="pct"?x.toFixed(1)+"%":f==="int"?Math.round(x).toLocaleString("vi-VN"):gon(x);
    if(!doAnim||matchMedia("(prefers-reduced-motion: reduce)").matches){ el.textContent=out(v); return; }
    const t0=performance.now(), dur=1100; const step=t=>{ const k=Math.min((t-t0)/dur,1), e=1-Math.pow(1-k,3); el.textContent=out(v*e); if(k<1) requestAnimationFrame(step); };
    requestAnimationFrame(step); });
  const nd=document.querySelector(".gauge .needle"); if(nd){ const a=nd.dataset.a; if(doAnim){ requestAnimationFrame(()=>requestAnimationFrame(()=>nd.style.transform=`rotate(${a}deg)`)); } else nd.style.transform=`rotate(${a}deg)`; }''')
R('const RENDER={','let LASTPAGE="";\nconst RENDER={')
R('''  if(!S.role){ root.innerHTML=pLogin(); return; }''','''  if(!S.role){ root.innerHTML=`<div class="${LASTPAGE!=="login"?"anim":""}"><div class="wrap" style="max-width:none">${pLogin()}</div></div>`; LASTPAGE="login"; document.querySelectorAll(".login>*").forEach((el,i)=>el.style.setProperty("--i",i)); return; }''')
R('.login{max-width:920px;','.anim .login>*{animation:rise .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0)*110ms)}\n.login{max-width:920px;')

# ---------- new Tổng quan ----------
a=s.index('function pTongQuan(){'); b=s.index('function ttPill(t)')
NEW=r'''function ring(p,col,size=110){ const v=Math.max(0,Math.min(p,100));
  return `<div class="ring" style="max-width:${size}px"><svg viewBox="0 0 42 42"><circle class="trk" cx="21" cy="21" r="16" fill="none" stroke-width="5"/><circle class="val" cx="21" cy="21" r="16" fill="none" stroke="${col}" stroke-width="5" pathLength="100" stroke-dasharray="${v} 100"/></svg><b data-count="${p}" data-fmt="pct">${p.toFixed(1)}%</b></div>`; }
function gauge(p){ const v=Math.max(0,Math.min(p,1.2)), ang=-90+Math.min(v,1)*180;
  const arc=(a0,a1)=>{const r=80,c=100,p0=[c+r*Math.cos(Math.PI*(1+a0)),100+r*Math.sin(Math.PI*(1+a0))],p1=[c+r*Math.cos(Math.PI*(1+a1)),100+r*Math.sin(Math.PI*(1+a1))];return `M${p0[0].toFixed(1)},${p0[1].toFixed(1)}A${r},${r} 0 0 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)}`;};
  return `<div class="gauge"><svg viewBox="0 0 200 118" role="img" aria-label="Đồng hồ đo doanh thu so với ngưỡng"><path d="${arc(0,1)}" fill="none" stroke="var(--hair)" stroke-width="18" stroke-linecap="round"/><path d="${arc(0,1)}" fill="none" stroke="url(#gauge)" stroke-width="18" stroke-linecap="round" opacity=".9"/>
   <line x1="${(100+80*Math.cos(Math.PI*1.8)).toFixed(1)}" y1="${(100+80*Math.sin(Math.PI*1.8)).toFixed(1)}" x2="${(100+58*Math.cos(Math.PI*1.8)).toFixed(1)}" y2="${(100+58*Math.sin(Math.PI*1.8)).toFixed(1)}" stroke="var(--fg)" stroke-width="2" opacity=".5"/>
   <g class="needle" data-a="${ang}" style="transform:rotate(-90deg)"><path d="M97 100 L100 34 L103 100 Z" fill="var(--fg)"/></g><circle cx="100" cy="100" r="9" fill="url(#gc)" stroke="var(--fg)" stroke-width="2.5"/></svg>
   <div class="gv" data-count="${p*100}" data-fmt="pct">${(p*100).toFixed(1)}%</div></div>`; }
function spark(vals,col){ if(vals.length<2) return ""; const mx=Math.max(...vals,1), W=120,H=40;
  const pts=vals.map((v,i)=>[i/(vals.length-1)*W, H-4-(v/mx)*(H-10)]);
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="areafill" d="M0,${H}L${pts.map(p=>p.map(n=>n.toFixed(1)).join(",")).join("L")}L${W},${H}Z" fill="${col}" opacity=".18"/><polyline class="drawline" pathLength="1" points="${pts.map(p=>p.map(n=>n.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`; }
function kpiCard(icon,label,val,sub,sp,col){ return `<div class="card kpi"><div class="top"><span class="chip">${ic(icon,30)}</span><div class="dots"><i style="background:var(--c1)"></i><i style="background:var(--c2)"></i><i style="background:var(--c3)"></i></div></div><div class="l">${label}</div><div class="v" ${typeof val==="number"?`data-count="${val}"`:""}>${typeof val==="number"?gon(val):val}</div><div class="s">${sub}</div>${sp?spark(sp,col):""}</div>`; }
function pTongQuan(){
  const tq=tongQuan(S.heso), tq0=tongQuan(1), ten=S.cfg.ten||"bạn";
  let h=`<div class="hero"><span class="heroic">${ic("spark",68)}</span><h1>Chào ${esc(ten)} <span class="demo-tag">Bản demo</span></h1><p>Hôm nay ${vn(iso(HOM_NAY))}. Gửi gì vào cũng được: tin nhắn chốt đơn, sao kê, báo cáo sàn. Trợ lý tự biến thành sổ sách.</p></div>`;
  if(!S.tx.length) return h+`<div class="grid g4">${[["chat","Gửi chứng từ","Tin nhắn, sao kê, báo cáo sàn"],["check","Bấm xác nhận","Trợ lý hỏi lại khi không chắc"],["ledger","Tự ghi sổ","Sổ doanh thu mẫu S1a-HKD"],["bell","Xem cảnh báo","Ngày dự kiến chạm ngưỡng"]].map(([i,t,d])=>`<div class="card"><span class="chip">${ic(i,30)}</span><h3 style="margin:12px 0 2px">${t}</h3><p class="sub" style="font-size:.86rem">${d}</p></div>`).join("")}</div>
   <div class="card"><h3>Bắt đầu trong 3 phút</h3><p class="sub">Nạp dữ liệu mẫu: shop thời trang khoảng 40 triệu/tháng từ tháng 1, kèm vài tin nhắn, sao kê và đơn sàn tuần này để thấy cách đối soát.</p><div class="row" style="margin-top:10px"><button class="btn pri" data-act="mau">${ic("spark",20)}Nạp dữ liệu mẫu</button><a class="btn" href="#tro-ly" style="text-decoration:none">${ic("chat",20)}Tự nhập giao dịch đầu tiên</a></div></div>`+foot;
  const nam=String(HOM_NAY.getFullYear()), rows=theoThang(S.tx.filter(t=>t.ngay.startsWith(nam)));
  const thang=iso(HOM_NAY).slice(0,7), dtThang=S.tx.filter(t=>t.tt==="da_ghi"&&t.loai==="ban_hang"&&t.ngay.startsWith(thang)).reduce((s,t)=>s+t.so_tien,0);
  let lk=0; const cum=rows.map(r=>lk+=r.dt);
  h+=`<div class="grid g4">${kpiCard("coin","Doanh thu lũy kế năm",tq.lk,tien(tq.lk),cum,"var(--c1)")}${kpiCard("cal","Doanh thu tháng này",dtThang,`Trung bình ${gon(tq0.tb)}/ngày`,rows.map(r=>r.dt),"var(--c3)")}
   ${kpiCard("trend","Lãi gộp ước tính",tq.lai,`Chi phí ${gon(tq.cp)} · phí sàn ${gon(tq.phi)}`,rows.map(r=>Math.max(r.lai,0)),"var(--c4)")}${kpiCard("clock","Cần bạn xác nhận",`${cho().length} khoản`,`<a href="#cho-duyet">Mở Chờ duyệt</a>`,null)}</div>`;
  const dkp=Math.min(tq.dk/S.cfg.nguong,1)*100, mau=tq.muc==="da_vuot"?"var(--bad)":tq.muc==="sap_cham"?"var(--c2)":"var(--c1)";
  h+=`<div class="card meter"><div class="gaugebox">${gauge(tq.tl)}<div><h3 style="margin:0">Doanh thu lũy kế so với ngưỡng ${gon(S.cfg.nguong)}/năm</h3><p class="sub" style="font-size:.86rem">Đồng hồ chuyển từ xanh sang hồng khi tiến gần ngưỡng. Vạch đậm là mốc cảnh báo sớm 80%.</p>
   <div class="track"><div class="fill" style="width:${Math.min(tq.tl,1)*100}%;background:${mau}"></div><div class="mk" style="left:80%"></div><div class="ml" style="left:80%">Cảnh báo sớm 80%</div><div class="mk" style="left:${dkp}%;background:${mau};opacity:.5;width:3px"></div></div>
   <div class="info"><span>Đã ghi: <b>${tien(tq.lk)}</b></span><span>Dự kiến cả năm: <b>${tien(tq.dk)}</b></span><span>Còn tới ngưỡng: <b>${tien(Math.max(S.cfg.nguong-tq.lk,0))}</b></span></div></div></div></div>`;
  if(tq.muc==="da_vuot") h+=`<div class="alert a-bad">${ic("stop",26)}<span><b>Đã vượt ngưỡng.</b> Cần kiểm tra nghĩa vụ thuế và hóa đơn điện tử với cơ quan thuế.</span></div>`;
  else if(tq.muc==="sap_cham") h+=`<div class="alert a-warn">${ic("warn",26)}<span><b>Sắp chạm ngưỡng.</b> ${tq.cham?`Dự kiến chạm vào ngày <b>${vn(iso(tq.cham))}</b>. `:""}Nên chuẩn bị sổ sách, chứng từ và hỏi cơ quan thuế về nghĩa vụ khi vượt ngưỡng.</span></div>`;
  else h+=`<div class="alert a-ok">${ic("check",26)}<span><b>An toàn.</b> Với tốc độ bán này, năm nay chưa chạm ngưỡng. Vẫn cần ghi sổ đầy đủ theo quy định.</span></div>`;
  h+=`<div class="card"><div class="grid g2" style="align-items:center"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span class="chip">${ic("orb",30)}</span><div><b>Giả lập kịch bản</b><div class="sub" style="font-size:.85rem">Từ nay doanh thu mỗi ngày bằng <b>${S.heso.toFixed(1)}×</b> hiện tại. Dự báo dùng trung bình ngày, chưa tính mùa vụ. Thử hạ ngưỡng ở Cài đặt để xem cảnh báo.</div></div></div>
   <input id="heso" type="range" min="0.5" max="4" step="0.1" value="${S.heso}" aria-label="Hệ số giả lập"></div></div>`;
  const ban=S.tx.filter(t=>t.tt==="da_ghi"&&t.loai==="ban_hang"&&t.ngay.startsWith(nam)); const bn={}; ban.forEach(t=>bn[t.nguon]=(bn[t.nguon]||0)+t.so_tien);
  const tot=Object.values(bn).reduce((a,b)=>a+b,0)||1, cols=["var(--c1)","var(--c3)","var(--c2)","var(--c4)","var(--muted)"], icn={tin_nhan:"chat",san:"bag",tien_mat:"coin",sao_ke:"ledger",anh:"cloud"};
  h+=`<div class="grid g32"><div class="card"><h3>${ic("chart",24)}Doanh thu, chi phí, lãi gộp theo tháng</h3><div class="legend"><span><i style="background:var(--c1)"></i>Doanh thu</span><span><i style="background:var(--c2)"></i>Chi phí</span><span><i style="background:var(--c3)"></i>Lãi gộp</span></div>${barChart(rows)}</div>
   <div class="card"><h3>${ic("coin",24)}Doanh thu theo nguồn</h3><div class="rings">${Object.entries(bn).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v],i)=>`<div>${ring(v/tot*100,cols[i])}<div class="nm">${ic(icn[k]||"spark",26)}<span><b style="color:var(--fg)">${NGUON[k]||k}</b><br>${gon(v)}</span></div></div>`).join("")}</div></div></div>`;
  h+=`<div class="card"><h3>${ic("trend",24)}Đường doanh thu lũy kế và dự báo chạm ngưỡng</h3><div class="legend"><span><i style="background:var(--c1)"></i>Thực tế</span><span><i style="background:var(--c2)"></i>Dự báo</span><span><i style="background:var(--bad)"></i>Ngưỡng</span></div>${lineChart(tq)}</div>`;
  const gan=[...S.tx].filter(t=>t.tt!=="bo_qua").sort((a,b)=>b.ngay.localeCompare(a.ngay)||b.id-a.id).slice(0,6);
  const nh=S.nhac.filter(n=>!n.xong).slice(0,4);
  h+=`<div class="grid g32"><div class="card"><h3>${ic("receipt",24)}Giao dịch gần đây</h3>${gan.map(txRow).join("")}</div><div class="card"><h3>${ic("bell",24)}Việc cần làm</h3>${nh.length?nh.map(n=>`<div class="tx"><span>${esc(n.nd)}</span>${pill(vn(n.han),n.han<iso(HOM_NAY)?"p-bad":"p-info")}</div>`).join(""):'<p class="sub">Không có việc tồn.</p>'}</div></div>`;
  return h+foot;
}
'''
s=s[:a]+NEW+s[b:]

# tx rows: icon per type
R('function txRow(t){ return `<div class="tx"><div>${pill','function txRow(t){ return `<div class="tx"><div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:10px">${ic({ban_hang:"bag",nhap_hang:"box",ca_nhan:"family",khac:"orb"}[t.loai]||"orb",30)}<div>${pill')
R('${esc(t.mo_ta.slice(0,70))}</div></div><div class="a">${tien(t.so_tien)}</div></div>`; }','${esc(t.mo_ta.slice(0,70))}</div></div></div><div class="a">${tien(t.so_tien)}</div></div>`; }')

# admin dashboard: rings for edit ratio
R('<div class="card kpi"><div class="l">Tỷ lệ người bán phải sửa</div><div class="v">${duyet.length?Math.round(sua/duyet.length*100):0}%</div><div class="s">${sua}/${duyet.length} lần duyệt có sửa</div></div>',
  '<div class="card kpi"><div class="row" style="flex-wrap:nowrap;justify-content:space-between"><div><div class="l">Tỷ lệ người bán phải sửa</div><div class="s">${sua}/${duyet.length} lần duyệt có sửa</div></div>${ring(duyet.length?sua/duyet.length*100:0,"var(--c2)",84)}</div></div>')
R('<div class="card kpi"><div class="l">Giao dịch</div><div class="v">${tong}</div>','<div class="card kpi"><div class="top"><span class="chip">${ic("receipt",30)}</span></div><div class="l">Giao dịch</div><div class="v" data-count="${tong}" data-fmt="int">${tong}</div>')
R('<div class="card kpi"><div class="l">Hàng chờ người bán</div>','<div class="card kpi"><div class="top"><span class="chip">${ic("clock",30)}</span></div><div class="l">Hàng chờ người bán</div>')
R('<div class="card kpi"><div class="l">Văn bản pháp lý</div><div class="v">${S.legal.length}</div><div class="s">${doanLuat()','<div class="card kpi"><div class="top"><span class="chip">${ic("doc",30)}</span></div><div class="l">Văn bản pháp lý</div><div class="v">${S.legal.length}</div><div class="s">${doanLuat()')
s=s.replace('<div style="height:9px;background:var(--surface-2);border-radius:6px;overflow:hidden;margin-top:3px"><div style="height:100%;','<div class="hbar"><div style="')
# sổ sách KPIs icons
for lab,icn in [("Doanh thu kỳ","coin"),("Chi phí kỳ","box"),("Phí sàn","bag"),("Thuế sàn đã nộp thay","shield")]:
    R(f'<div class="card kpi"><div class="l">{lab}</div>',f'<div class="card kpi"><div class="top"><span class="chip">${{ic("{icn}",30)}}</span></div><div class="l">{lab}</div>')
# hỏi đáp KPIs
R('<div class="card kpi"><div class="l">Văn bản đã nạp</div>','<div class="card kpi"><div class="top"><span class="chip">${ic("doc",30)}</span></div><div class="l">Văn bản đã nạp</div>')
R('<div class="card kpi"><div class="l">Số đoạn tra cứu</div>','<div class="card kpi"><div class="top"><span class="chip">${ic("search",30)}</span></div><div class="l">Số đoạn tra cứu</div>')
open(p,'w',encoding='utf-8').write(s)
print("patched", s.count("ic("))
