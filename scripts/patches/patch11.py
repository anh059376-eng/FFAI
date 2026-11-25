# patch11.py · Bé Sổ hỏi đáp riêng (luật + cách dùng, hàm "hoi-dap", không lẫn với Trợ lý ghi sổ)
#             + nền xanh dương pastel loang + chế độ sáng/tối + cỡ chữ + bỏ chú thích chân trang. Áp SAU patch10.
# Dùng: python3 patch11.py app.js app.css
import sys, re
p, css_p = sys.argv[1], sys.argv[2]
s = open(p, encoding='utf-8').read()
def R(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, f'{p}: tìm thấy {c} lần (cần {n}): {a[:90]!r}'
    s = s.replace(a, b)

# 1) Bỏ chú thích chân trang
m = re.search(r'const foot = `<div class="foot">Đội FFAI[^\n]*\n', s)
assert m, 'không thấy dòng foot'
GD_JS = r'''// Giao diện: sáng/tối + cỡ chữ, lưu trên máy
let GD={theme:"auto",fs:1}; try{ GD={...GD,...JSON.parse(localStorage.getItem("sosach_gd")||"{}")}; }catch(_){}
function apGiaoDien(){ const r=document.documentElement; if(GD.theme==="auto") delete r.dataset.theme; else r.dataset.theme=GD.theme; r.style.setProperty("--fs",GD.fs); }
function luuGD(){ try{ localStorage.setItem("sosach_gd",JSON.stringify(GD)); }catch(_){} apGiaoDien(); }
function laToi(){ return GD.theme==="dark"||(GD.theme==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches); }
apGiaoDien();
const foot = "";
'''
s = s[:m.start()] + GD_JS + s[m.end():]


# Biểu tượng mới: mặt trời, mặt trăng, mắt (giao diện)
R(' cam:`', r""" sun:`<circle cx="24" cy="24" r="9" fill="#F7B955"/><g stroke="#F7B955" stroke-width="3.5" stroke-linecap="round"><path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.5 10.5l3.5 3.5M34 34l3.5 3.5M10.5 37.5 14 34M34 14l3.5-3.5"/></g>`,
 moon:`<path d="M30 6a18 18 0 1 0 12 26A15 15 0 0 1 30 6z" fill="#8FB2F2"/><circle cx="34" cy="12" r="2" fill="#F7B955"/><circle cx="40" cy="20" r="1.5" fill="#F7B955"/>`,
 eye:`<path d="M4 24s7-13 20-13 20 13 20 13-7 13-20 13S4 24 4 24z" fill="#B7D3F6"/><circle cx="24" cy="24" r="8" fill="#4F7FE0"/><circle cx="26.5" cy="21.5" r="2.5" fill="#fff"/>`,
 cam:`""")

# 2) Nút sáng/tối ở thanh bên
R('''<button class="sidebtn" data-act="logout">''',
  '''<button class="sidebtn" data-act="doitheme" aria-label="Đổi giao diện sáng/tối">${ic(laToi()?"sun":"moon",20,"inl")}${laToi()?"Giao diện sáng":"Giao diện tối"}</button><button class="sidebtn" data-act="logout">''', 2)

# 3) Mục "Giao diện" trong Cài đặt
R('''   muc("mat-khau",''', '''   muc("giao-dien","eye","Giao diện","Sáng / tối · cỡ chữ "+Math.round(GD.fs*100)+"%",`<div class="fld"><label>Chế độ màu</label><div class="seg">${[["auto","Theo máy"],["light","Sáng"],["dark","Tối"]].map(([k,t])=>`<button class="btn sm ${GD.theme===k?"pri":"ghost"}" data-gdtheme="${k}" aria-pressed="${GD.theme===k}">${t}</button>`).join("")}</div></div>
     <div class="fld" style="margin-top:12px"><label>Cỡ chữ toàn trang</label><div class="seg">${[[.9,"Nhỏ"],[1,"Vừa"],[1.12,"Lớn"],[1.25,"Rất lớn"],[1.4,"Cực lớn"]].map(([k,t])=>`<button class="btn sm ${GD.fs===k?"pri":"ghost"}" data-gdfs="${k}" aria-pressed="${GD.fs===k}" style="font-size:${k}em">${t}</button>`).join("")}</div>
     <p class="sub" style="margin-top:8px">Hoặc bấm <b>A−</b> / <b>A+</b> để chỉnh từng bước: <button class="btn sm ghost" data-gdfs="-">A−</button> <button class="btn sm ghost" data-gdfs="+">A+</button></p></div>`)+
   muc("mat-khau",''')

# 4) Khung chat riêng của Bé Sổ: hỏi đáp luật & cách dùng
R('''const HOI_NHANH=[''', r'''const HD_URL = CFG_SB.supabaseUrl ? CFG_SB.supabaseUrl.replace(/\/$/,"")+"/functions/v1/"+(window.SOSACH_HD_FN||"hoi-dap") : "";
let PET_HOI=false;
const GOI_Y_PET=["Bán trên sàn có bị trừ thuế không?","Cách đổi ngưỡng cảnh báo?","Thêm loại doanh thu riêng thế nào?","Ghi một khoản bán ở đâu?"];
function mdNhe(t){ return esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/(^|[^*])\*([^*\n]+?)\*/g,"$1<i>$2</i>").split("\n").map(d=>/^\s*[-•*]\s+/.test(d)?`<span class="li">${d.replace(/^\s*[-•*]\s+/,"")}</span>`:d).join("<br>").replace(/<br>(<span class="li">)/g,"$1").replace(/(<\/span>)<br>/g,"$1"); }
const tron=s=>String(s).replace(/<[^>]+>/g,"");
function taiLieuHD(cau){ const out=FAQ.map(f=>({ten:f.q,nguon:f.n.map(x=>x[0]+" "+x[1]).join("; "),noi_dung:tron(f.a)}));
  try{ if(typeof HT!=="undefined"&&HT&&HT.legal&&HT.legal.length){ const q=tachTu(bodau(cau));
    doanLuat().map(([ten,d])=>{ let k=0; tachTu(bodau(d)).forEach(t=>{ if(q.has(t)) k++; }); return {k,ten,d}; }).filter(x=>x.k>0).sort((a,b)=>b.k-a.k).slice(0,6)
      .forEach(x=>out.push({ten:x.ten,nguon:"văn bản quản trị viên đã nạp",noi_dung:x.d.slice(0,1400)})); } }catch(_){}
  return out; }
function nguCanhHD(){ try{ return {ten_shop:S.cfg.ten||"",nguong:S.cfg.nguong||null,cho_duyet:cho().length}; }catch(_){ return {}; } }
function hdDuPhong(cau){ const q=tachTu(bodau(cau)); let tot=null,k0=0; FAQ.forEach(f=>{ let k=0; tachTu(bodau(f.q+" "+f.k)).forEach(t=>{ if(q.has(t)) k++; }); if(k>k0){ k0=k; tot=f; } });
  return tot&&k0>=2? tron(tot.a)+(tot.n.length?"\n(Nguồn: "+tot.n.map(x=>x[0]).join(", ")+")":"") : "Mình đang mất kết nối với máy chủ nên chưa trả lời được. Bạn thử lại sau một chút, hoặc xem trang **Hỏi đáp quy định** nha."; }
async function hoiBeSo(cau){ cau=String(cau||"").trim(); if(!cau||PET_HOI) return; if(!S.petchat) S.petchat=[];
  PET.hoiNhanh=""; S.petchat.push({me:true,t:cau}); PET_HOI=true; PET_HD=Date.now(); petRender();
  let tl="";
  try{ if(!HD_URL) throw new Error("chưa cấu hình máy chủ"); const ve=await veAI(); const ctl=new AbortController(); const h=setTimeout(()=>ctl.abort(),25000);
    const r=await fetch(HD_URL,{method:"POST",signal:ctl.signal,headers:{"Content-Type":"application/json","Authorization":"Bearer "+ve,"apikey":CFG_SB.supabaseAnonKey},
      body:JSON.stringify({cau,lich_su:S.petchat.slice(-9,-1),tai_lieu:taiLieuHD(cau),ngu_canh:nguCanhHD()})});
    clearTimeout(h); const j=await r.json(); if(!j.ok) throw new Error(j.loi||"lỗi"); tl=j.tra_loi;
  }catch(err){ console.warn("Bé Sổ hỏi đáp lỗi:",err); tl=hdDuPhong(cau); }
  PET_HOI=false; S.petchat.push({me:false,t:tl}); if(S.petchat.length>60) S.petchat=S.petchat.slice(-60); luu();
  petFx("vui",1600); }
const HOI_NHANH=[''')
R('''const HOI_NHANH=["Bạn cần mình giúp gì nè? Ghi một khoản bán, hay hỏi doanh thu hôm nay?","Hôm nay bán được gì chưa, kể mình nghe với?","Có biên lai hay hóa đơn nào cần mình đọc không?","Muốn xem còn khoản nào chờ duyệt không nè?"];''',
  '''const HOI_NHANH=["Bạn muốn hỏi gì nè? Luật thuế cho shop online, hay cách dùng Sổ Sách AI?","Có chỗ nào trong ứng dụng bạn chưa biết dùng không? Hỏi mình nha!","Thắc mắc về thuế sàn, hóa đơn, sổ sách? Mình tra giúp cho.","Cần mình chỉ chỗ đổi ngưỡng, thêm loại riêng hay bật bảo mật 2 lớp không?"];''')
# Đang hỏi đáp: Bé Sổ suy nghĩ
R('''  if(DANG_DOC) return "xoay";''', '''  if(DANG_DOC||PET_HOI) return "xoay";''')

# Nội dung khung chat: chỉ lấy S.petchat, không lấy S.chat của Trợ lý
R('''  const ms=S.chat.slice(-6).map(m=>`<div class="msg ${m.me?"me":""}"><div class="who">${m.me?"Bạn":"Bé Sổ"}</div>${m.t}</div>`).join("")+hoi.map(hoiCard).join("");''',
  '''  const ms=(S.petchat||[]).slice(-20).map(m=>`<div class="msg ${m.me?"me":""}"><div class="who">${m.me?"Bạn":"Bé Sổ"}</div>${m.me?esc(m.t):mdNhe(m.t)}</div>`).join("")+(PET_HOI?`<div class="msg dang"><div class="who">Bé Sổ</div><span class="dots"><i></i><i></i><i></i></span></div>`:"");
  const goiY=(S.petchat||[]).length?"":`<div class="pgoiy">${GOI_Y_PET.map(q=>`<button class="chipq" data-pgoiy="${esc(q)}">${esc(q)}</button>`).join("")}</div>`;''')
R('''${DANG_DOC?"đang đọc…":n?`${n} khoản chờ duyệt`:"trợ lý ghi sổ của bạn"}''', '''${PET_HOI?"đang nghĩ…":"hỏi đáp: luật & cách dùng"}''')
R('''<a href="#tro-ly" class="pc-mo" data-act="petmo">Mở rộng</a>''', '''${(S.petchat||[]).length?`<button class="pc-mo" data-act="petxoa">Xóa chat</button>`:""}''')
R('''<div class="pc-body" id="pcbody">${ms||`<div class="msg"><div class="who">Bé Sổ</div>${petLoi()}</div>`}''',
  '''<div class="pc-body" id="pcbody">${ms||`<div class="msg"><div class="who">Bé Sổ</div>Chào bạn! Đây là góc <b>hỏi đáp riêng</b> của mình: hỏi về <b>thuế, hóa đơn, sổ sách</b> cho hộ kinh doanh, hoặc <b>cách dùng</b> Sổ Sách AI. Muốn ghi giao dịch thì vào trang <a href="#tro-ly">Trợ lý ghi sổ</a> nha.</div>`}''')
R('''<textarea id="po" rows="1" placeholder="Nhắn Bé Sổ…" aria-label="Tin nhắn cho Bé Sổ"></textarea><input type="file" id="pfanh" accept="image/*" hidden><button class="btn sm ghost" data-act="petanh" aria-label="Gửi ảnh">${ic("cam",20)}</button>''',
  '''<textarea id="po" rows="1" placeholder="Hỏi về luật thuế hoặc cách dùng…" aria-label="Câu hỏi cho Bé Sổ"></textarea>''')
# chèn gợi ý ngay trước ô nhập
R('''   <div class="pc-in">''', '''   ${goiY}<div class="pc-in">''')
R('''Bé Sổ đi theo bạn ở mọi trang: kéo thả tùy ý, bấm vào để chat nhanh.''', '''Bé Sổ ở góc màn hình là trợ lý hỏi đáp riêng: bấm vào để hỏi luật thuế hoặc cách dùng.''')
# Gửi: dùng hỏi đáp riêng
R('''else if(a.act==="petgui"){ const o=document.getElementById("po"); const v=o?o.value:""; if(o) o.value=""; gui(v); }''',
  '''else if(a.act==="petgui"){ const o=document.getElementById("po"); const v=o?o.value:""; if(o) o.value=""; hoiBeSo(v); }
  else if(a.act==="petxoa"){ S.petchat=[]; luu(); petRender(); }
  else if(a.act==="doitheme"){ GD.theme=laToi()?"light":"dark"; luuGD(); render(); }''')
R('''if(e.target.id==="po"&&e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); const v=e.target.value; e.target.value=""; gui(v); }''',
  '''if(e.target.id==="po"&&e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); const v=e.target.value; e.target.value=""; hoiBeSo(v); }''')
s += r'''
document.addEventListener("click",e=>{ const g=e.target.closest&&e.target.closest("[data-pgoiy],[data-gdtheme],[data-gdfs]"); if(!g) return;
  if(g.dataset.pgoiy){ hoiBeSo(g.dataset.pgoiy); return; }
  if(g.dataset.gdtheme){ GD.theme=g.dataset.gdtheme; luuGD(); render(); return; }
  if(g.dataset.gdfs){ const B=[.9,1,1.12,1.25,1.4]; let v=g.dataset.gdfs; if(v==="+"||v==="-"){ let i=B.indexOf(GD.fs); if(i<0) i=1; i=Math.min(B.length-1,Math.max(0,i+(v==="+"?1:-1))); GD.fs=B[i]; } else GD.fs=+v; luuGD(); render(); } });
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>{ if(GD.theme==="auto"&&typeof render==="function") try{ render(); }catch(_){} });
'''
open(p, 'w', encoding='utf-8').write(s)

CSS = r'''
/* ===== Nền xanh dương pastel loang ===== */
:root{--bg:#E6F0FC;--blob1:#B7D3F6;--blob2:#CBE2FA;--blob3:#9FC6EF;--blob4:#D2E8F7;--brand:#4F7FE0;--brand-2:#8FB2F2;--brand-soft:rgba(79,127,224,.14);
  --vio:#3E6BC8;--vio-bg:rgba(143,178,242,.26);--c1:#5D8DEB;--shadow:0 20px 50px -24px rgba(40,80,150,.35),0 2px 6px rgba(40,80,150,.06)}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--bg:#0E1930;--blob1:#1D3A6E;--blob2:#22466F;--blob3:#173B5C;--blob4:#283F78;
  --glass:rgba(28,44,80,.55);--glass-2:rgba(28,44,80,.38);--glass-hi:rgba(52,78,130,.6);--brand:#8FB2F2;--brand-2:#B9CFF7;--brand-soft:rgba(143,178,242,.18);--on-brand:#0E1930;
  --vio:#B9CFF7;--vio-bg:rgba(143,178,242,.18);--c1:#8FB2F2;--muted:#A3B2CF;--fg:#E8EEFA}}
:root[data-theme="dark"]{--bg:#0E1930;--blob1:#1D3A6E;--blob2:#22466F;--blob3:#173B5C;--blob4:#283F78;
  --glass:rgba(28,44,80,.55);--glass-2:rgba(28,44,80,.38);--glass-hi:rgba(52,78,130,.6);--brand:#8FB2F2;--brand-2:#B9CFF7;--brand-soft:rgba(143,178,242,.18);--on-brand:#0E1930;
  --vio:#B9CFF7;--vio-bg:rgba(143,178,242,.18);--c1:#8FB2F2;--muted:#A3B2CF;--fg:#E8EEFA}
:root[data-theme="light"]{color-scheme:light}
/* ===== Cỡ chữ toàn trang ===== */
html{font-size:calc(16px*var(--fs,1))}
body{font-size:calc(15px*var(--fs,1))}
.seg{display:flex;flex-wrap:wrap;gap:6px}
/* ===== Khung hỏi đáp Bé Sổ ===== */
.pc-body .msg .li{display:block;padding-left:14px;position:relative}
.pc-body .msg .li::before{content:"•";position:absolute;left:3px}
.pc-body .msg a{color:var(--brand);font-weight:600}
.pc-body .msg.dang .dots{display:inline-flex;gap:4px;padding:4px 0}
.pc-body .msg.dang .dots i{width:7px;height:7px;border-radius:50%;background:var(--brand);opacity:.35;animation:chamNhay 1s infinite}
.pc-body .msg.dang .dots i:nth-child(2){animation-delay:.15s}.pc-body .msg.dang .dots i:nth-child(3){animation-delay:.3s}
@keyframes chamNhay{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}
.pgoiy{display:flex;flex-wrap:wrap;gap:6px;padding:0 10px 8px}
.chipq{font:inherit;font-size:.8rem;border:1px solid var(--brand-2);background:var(--brand-soft);color:var(--fg);border-radius:999px;padding:5px 10px;cursor:pointer;text-align:left}
.chipq:hover{background:var(--brand);color:var(--on-brand)}
button.pc-mo{font:inherit;font-size:.78rem;background:none;border:0;color:var(--brand);cursor:pointer;font-weight:600}
.pc-av{background:#DCEBFB}
.btn.pri,.tabs button[aria-selected="true"]{background:linear-gradient(145deg,#8FB8F5,#4F7FE0);box-shadow:inset 0 1px 3px rgba(255,255,255,.5),0 10px 22px -10px rgba(79,127,224,.9)}
.msg.me{background:linear-gradient(145deg,rgba(190,214,250,.8),rgba(143,178,242,.6))}
.brand i,.hero::before,.avlon{background:linear-gradient(145deg,#A9C8F7,#5D8DEB)}
'''
open(css_p, 'a', encoding='utf-8').write(CSS)
print('OK', p)
