# patch8.py · Góp ý lần 2 (22/11/2026): Cài đặt dạng mục xổ xuống, Bé Sổ nổi kéo thả + khung chat nhỏ,
# làm lại Chờ duyệt, sửa lời Bé Sổ bị xuống dòng. Áp SAU patch7.  Dùng: python3 patch8.py app.js app.css
import sys
p, css_p = sys.argv[1], sys.argv[2]
s = open(p, encoding='utf-8').read()

def R(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, f'{p}: tìm thấy {c} lần (cần {n}): {a[:90]!r}'
    s = s.replace(a, b)

def cut_fn(name):
    i = s.index('function ' + name + '(){')
    j = s.index('+foot;\n}', i) + len('+foot;\n}')
    return i, j

# ---------- 1. Trợ lý: bỏ khối linh vật cố định (linh vật giờ nổi trên mọi trang) ----------
R(r'''  return `<div class="card pethero"><div class="pet ${st}" role="img" aria-label="Linh vật Bé Sổ">${petSvg()}</div>
   <div class="petnoi"><div class="bubble"><b>Bé Sổ</b><span>${DANG_DOC?"Đang đọc, chờ mình xíu nha…":petLoi()}</span></div>
    <div class="petstat">''',
  r'''  return `<div class="trohead"><div><div class="ph"><span class="chip">${ic("chat",30)}</span><h1>Trợ lý ghi sổ</h1></div><p class="sub">Nhắn như nhắn bạn bè. Bé Sổ đi theo bạn ở mọi trang: kéo thả tùy ý, bấm vào để chat nhanh.</p></div>
    <div class="petstat">''')
R(r'''<b>${(tq.tl*100).toFixed(1)}%</b></div></div></div></div>
  <div class="card chatcard">''', r'''<b>${(tq.tl*100).toFixed(1)}%</b></div></div></div>
  <div class="card chatcard">''')

# ---------- 2. Lời Bé Sổ sau khi đọc: không còn "Ghi xong 0 khoản" ----------
R(r'''hoiN?`Ghi xong ${ds.length-hoiN} khoản. Còn <b>${hoiN} khoản</b> mình chưa chắc, bạn chọn giúp mình bên dưới nha.`''',
  r'''hoiN?`${ds.length-hoiN?`Đã ghi ${ds.length-hoiN} khoản. `:""}Có <b>${hoiN} khoản</b> mình chưa chắc, bạn chọn giúp mình nha.`''')
R(r'''`Xong! Mình đã ghi <b>${ds.length} khoản</b> vào sổ.`; }''',
  r'''`Xong! Mình đã ghi <b>${ds.length} khoản</b> vào sổ.`; PET.tipDen=Date.now()+6000; setTimeout(petRender,6100); }''')

# ---------- 3. Chờ duyệt mới ----------
i, j = cut_fn('pChoDuyet')
old = s[i:j]
k1 = old.index('<div class="dsua"'); k2 = old.index('</div></div>`; }).join("")')
dsua = old[k1:k2] + '</div>'
new_cd = r'''function pChoDuyet(){
  const ds=cho();
  let h=`<div><div class="ph"><span class="chip">${ic("check",30)}</span><h1>Chờ duyệt</h1></div><p class="sub">Bé Sổ chưa chắc những khoản này. Xem nhanh rồi bấm Ghi sổ, cần thì bấm Sửa.</p></div>`;
  if(!ds.length) return h+`<div class="card cdtrong">${ic("check",56)}<b>Không còn khoản nào cần duyệt</b><span class="sub">Khoản mới mà Bé Sổ chưa chắc sẽ hiện ở đây.</span><a class="btn" href="#tro-ly" style="text-decoration:none">${ic("chat",20)}Về Trợ lý</a></div>`+foot;
  const doan=ds.filter(t=>t.tt==="cho_duyet"&&t.loai!=="khac"), tong=ds.reduce((a,t)=>a+t.so_tien,0), trung=ds.filter(t=>t.tt==="trung").length, chuaRo=ds.filter(t=>t.loai==="khac").length;
  h+=`<div class="card cdtom"><div class="cdso"><div><span class="l">Cần duyệt</span><b>${ds.length} khoản</b></div><div><span class="l">Tổng tiền</span><b>${tien(tong)}</b></div><div><span class="l">Chưa rõ loại</span><b>${chuaRo}</b></div><div><span class="l">Nghi trùng</span><b>${trung}</b></div></div>${doan.length?`<button class="btn pri" data-act="duyetnhanh">${ic("check",20)}Ghi nhanh ${doan.length} khoản đã đoán loại</button>`:""}</div>`;
  const ICL={ban_hang:"bag",nhap_hang:"box",ca_nhan:"family",khac:"spark"};
  return h+`<div class="cdds">`+ds.map(t=>{ const g=S.tx.find(x=>x.id===t.trung), mo=SUA.has(t.id), ke=kenhCua(t), pt=Math.round((t.tc||0)*100), mt=String(t.mo_ta||"").trim(), moTa=mt&&mt.replace(/\D/g,"")!==String(Math.abs(t.so_tien))?mt:"";
    return `<article class="card cd ${t.tt==="trung"?"cdtrung":""} ${mo?"mo":""}"><div class="cdmain">
     <span class="cdic l-${t.loai}">${ic(ICL[t.loai]||"spark",30)}</span>
     <div class="cdnd"><div class="cdtop"><b class="cdtien ${t.so_tien<0?"am":""}">${tien(t.so_tien)}</b>${t.loai!=="khac"?pill((tenNhan(t)||LOAI[t.loai])+" · đoán",LOAI_P[t.loai]):pill("Chưa rõ loại","p-vio")}${t.loai==="ban_hang"&&ke!=="khac"?pill(KENH[ke],"p-info"):""}</div>
      ${moTa?`<div class="cdmt">“${esc(moTa)}”</div>`:""}
      <div class="cdmeta">${ic("cal",16)}${vn(t.ngay)}<span>·</span>${NGUON[t.nguon]||t.nguon}<span>·</span><span class="tcbar" title="Độ chắc chắn của AI"><i style="width:${pt}%;background:${pt>=80?"#62C3A7":pt>=60?"#F2BE45":"#EE8099"}"></i></span>AI chắc ${pt}%</div>
      ${t.ly_do?`<div class="cdai">${ic("spark",16)}<span>${esc(t.ly_do)}</span></div>`:""}
      ${t.tt==="trung"?`<div class="cdai warn">${ic("warn",16)}<span>Giống GD${String(t.trung).padStart(5,"0")}: ${esc(g?g.mo_ta:"")}</span></div>`:""}</div>
     <div class="cdbtn"><button class="btn pri" data-ghi="${t.id}">${ic("check",18)}Ghi sổ</button><button class="btn ${mo?"on":""}" data-act="suagd" data-id="${t.id}" aria-expanded="${mo}">${ic("sliders",18)}${mo?"Xong":"Sửa"}</button><button class="btn ghost" data-xn="${t.id}:bo_qua">${t.tt==="trung"?"Trùng, bỏ":"Bỏ qua"}</button></div></div>
    ''' + dsua + r'''</article>`; }).join("")+`</div>`+foot;
}'''
s = s[:i] + new_cd + s[j:]

# ---------- 4. Cài đặt dạng mục xổ xuống ----------
i, j = cut_fn('pCaiDat')
old = s[i:j]
def between(a, b, incl_b=False):
    x = old.index(a) + len(a); y = old.index(b, x)
    return old[x:y + (len(b) if incl_b else 0)]
ho_so = between('<div class="card"><h3>Hồ sơ doanh nghiệp</h3>', '<button class="btn pri" data-act="luucd">Lưu hồ sơ</button>', True)
qt = between('<div class="card"><h3>Cấu hình do quản trị viên đặt</h3>', 'Báo quản trị viên để chỉnh.</p>', True)
mk = between('<div class="card"><h3>Đổi mật khẩu</h3>', '</div></div>\n  <div class="grid g2"><div class="card"><b>Dữ liệu mẫu</b>') + '</div>'
dl = '<div class="card"><b>Dữ liệu mẫu</b>' + between('<div class="grid g2"><div class="card"><b>Dữ liệu mẫu</b>', '</div></div>`+foot;') + '</div>'
dl = dl.replace('<div class="card">', '<div class="subbox">')
new_cd2 = r'''const MO_CD=new Set(["ho-so"]);
document.addEventListener("toggle",e=>{ const d=e.target; if(d&&d.classList&&d.classList.contains("acc")) d.open?MO_CD.add(d.dataset.k):MO_CD.delete(d.dataset.k); },true);
function muc(k,icn,ten,tom,body){ return `<details class="card acc" data-k="${k}" ${MO_CD.has(k)?"open":""}><summary><span class="chip">${ic(icn,26)}</span><span class="acct"><b>${ten}</b><small>${tom}</small></span><span class="accv" aria-hidden="true"></span></summary><div class="accb">${body}</div></details>`; }
const ruot=html=>html.replace(/^<div class="card"><h3>[\s\S]*?<\/h3>/,"").replace(/<\/div>\s*$/,"");
function pCaiDat(){
  const c=ME.cfg, bat=(MFA.ds||[]).some(f=>f.status==="verified");
  return `<div><div class="ph"><span class="chip">${ic("gear",30)}</span><h1>Cài đặt</h1></div><p class="sub">Bấm vào từng mục để mở hoặc thu gọn.</p></div><div class="accds">`+
   muc("ho-so","store","Hồ sơ doanh nghiệp",esc(S.cfg.ten||"Chưa đặt tên")+" · ảnh, tên hiển thị",`''' + ho_so + r'''`)+
   muc("nguong","trend","Ngưỡng doanh thu & mốc cảnh báo",`${gon(S.cfg.nguong)}/năm · mốc ${mocCB().map(m=>Math.round(m*100)).join("/")}%`,ruot(nguongCard()))+
   muc("loai","box","Loại doanh thu / chi phí riêng",loaiRieng().length?loaiRieng().map(r=>esc(r.ten)).join(", "):"Chưa có loại riêng",ruot(loaiRiengCard()))+
   muc("bao-mat","lock","Bảo mật 2 lớp & số điện thoại",(LA_DEMO?"Chỉ có trên bản chính":bat?"Đang bật":"Đang tắt")+(S.cfg.sdt?" · "+esc(S.cfg.sdt):""),ruot(baoMatCard()))+
   muc("mat-khau","shield","Đổi mật khẩu","Mật khẩu ít nhất 8 ký tự, có chữ và số",`''' + mk + r'''`)+
   muc("quan-tri","gear","Cấu hình do quản trị viên đặt",`${NGANH[c.nganh]||c.nganh} · thuế sàn ${(THUE_SAN*100).toFixed(1).replace(".",",")}%`,`''' + qt + r'''`)+
   muc("du-lieu","cloud","Dữ liệu: mẫu, sao lưu, xóa","Nạp dữ liệu mẫu, tải file sao lưu, bắt đầu lại",`<div class="subgrid">''' + dl + r'''</div>`)+`</div>`+foot;
}'''
s = s[:i] + new_cd2 + s[j:]

# ---------- 5. Bé Sổ nổi: kéo thả, bấm mở khung chat nhỏ ----------
PET_JS = r'''// ===== Bé Sổ nổi: kéo thả khắp màn hình, bấm để mở khung chat nhỏ =====
const PX_MAP=[
".......YY.......",
"........O.......",
"...OOOOOOOOOO...",
"..OPPPPPPPPPPO..",
"..OPCCCCCCCCPO..",
"..OPCCCCCCCCPO..",
"..OPCEECCEECPO..",
"..OPCEECCEECPO..",
".OOPKCCCCCCKPOO.",
".OPPCCCMMCCCPPO.",
".OOPCCCCCCCCPOO.",
"..OPLLLLLLLLPO..",
"..OPPPPPPPPPPO..",
"...OOOOOOOOOO...",
"....GG....GG....",
"....GG....GG...."];
const PX_MAU={O:"#2A2350",P:"#8B7CF6",L:"#C9C0FF",C:"#FFF6E6",E:"#2A2350",K:"#F4A3B5",Y:"#F5C451",M:"#2A2350",G:"#2A2350"};
const pxO=(x,y)=>`<rect x="${x}" y="${y}" width="1.04" height="1.04"/>`;
function pxSvg(){ const g={}; PX_MAP.forEach((r,y)=>[...r].forEach((ch,x)=>{ if(ch!==".") (g[ch]=g[ch]||[]).push(pxO(x,y)); }));
  const xs=(cls,mau,cells)=>`<g class="${cls}" fill="${mau}">${cells.map(([x,y])=>pxO(x,y)).join("")}</g>`;
  return `<svg viewBox="0 -1 20 18" shape-rendering="crispEdges" aria-hidden="true"><g class="px-than">${Object.entries(g).map(([k,v])=>`<g class="px-${k}" fill="${PX_MAU[k]}">${v.join("")}</g>`).join("")}${xs("px-H",PX_MAU.E,[[5,6],[6,6],[4,7],[7,7],[9,6],[10,6],[8,7],[11,7]])}${xs("px-HM",PX_MAU.M,[[6,9],[7,10],[8,10],[9,9]])}</g>${xs("px-hoi","#F2A93B",[[17,0],[18,0],[19,1],[18,2],[18,4]])}<g class="px-cham" fill="#8B7CF6">${pxO(15,2)}${pxO(17,1)}${pxO(19,0)}</g></svg>`; }
let PETPOS=null, PET_MO=false; try{ PETPOS=JSON.parse(localStorage.getItem("sosach_pet")||"null"); }catch(e){}
function petViTri(){ const w=innerWidth,h=innerHeight, p=PETPOS||{x:w-110,y:h-(w<900?200:130)}; return {x:Math.min(Math.max(p.x,4),w-96),y:Math.min(Math.max(p.y,4),h-86)}; }
function datPanel(){ const pc=document.getElementById("petchat"), fab=document.getElementById("petfab"); if(!pc||!fab) return;
  const r=fab.getBoundingClientRect(), W=Math.min(350,innerWidth-16); pc.style.width=W+"px"; const H=pc.offsetHeight||440;
  const cl=(v,a,b)=>Math.max(a,Math.min(v,b)); let x, y;
  if(innerWidth<=640){ x=8; y=cl(innerHeight-H-84,8,innerHeight-H-8); } // điện thoại: khung chat nằm dưới, Bé Sổ tạm ẩn
  else if(r.top>=H+18){ x=r.left+r.width/2-W/2; y=r.top-H-10; }       // đủ chỗ phía trên
  else if(innerHeight-r.bottom>=H+18){ x=r.left+r.width/2-W/2; y=r.bottom+10; } // đủ chỗ phía dưới
  else { x=r.left>=W+18?r.left-W-10:r.right+10; y=r.top+r.height-H; }  // không thì đặt bên cạnh, không che Bé Sổ
  pc.style.left=cl(x,8,innerWidth-W-8)+"px"; pc.style.top=cl(y,8,innerHeight-H-8)+"px"; }
function moPet(mo){ PET_MO=mo; PET.tipDen=0; petRender(); if(mo) setTimeout(()=>{ const o=document.getElementById("po"); if(o&&innerWidth>640) o.focus(); },40); }
function ganKeo(el){ let d=null;
  el.addEventListener("pointerdown",e=>{ if(e.button) return; const r=el.getBoundingClientRect(); d={sx:e.clientX,sy:e.clientY,ox:r.left,oy:r.top,keo:false}; try{ el.setPointerCapture(e.pointerId); }catch(_){} });
  el.addEventListener("pointermove",e=>{ if(!d) return; const dx=e.clientX-d.sx, dy=e.clientY-d.sy; if(!d.keo&&Math.hypot(dx,dy)<6) return;
    if(!d.keo){ d.keo=true; el.classList.add("keo"); } PETPOS={x:d.ox+dx,y:d.oy+dy}; const q=petViTri(); el.style.left=q.x+"px"; el.style.top=q.y+"px"; datPanel(); });
  el.addEventListener("pointerup",()=>{ if(!d) return; const keo=d.keo; d=null; el.classList.remove("keo");
    if(keo){ PETPOS=petViTri(); try{ localStorage.setItem("sosach_pet",JSON.stringify(PETPOS)); }catch(_){} } else moPet(!PET_MO); });
  el.addEventListener("pointercancel",()=>{ d=null; el.classList.remove("keo"); });
  el.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); moPet(!PET_MO); } }); }
function petRender(){
  let fab=document.getElementById("petfab"), pc=document.getElementById("petchat");
  if(!(ME&&APP==="user"&&S)){ if(fab) fab.remove(); if(pc) pc.remove(); return; }
  if(!fab){ fab=document.createElement("div"); fab.id="petfab"; fab.tabIndex=0; fab.setAttribute("role","button"); fab.setAttribute("aria-label","Bé Sổ: kéo để di chuyển, bấm để chat nhanh"); document.body.appendChild(fab); ganKeo(fab); }
  const q=petViTri(); fab.style.left=q.x+"px"; fab.style.top=q.y+"px";
  fab.className=(DANG_DOC?"nghi":PET.tt||"cho")+(fab.classList.contains("keo")?" keo":"")+(PET_MO?" mo":"");
  const n=cho().length, tip=!PET_MO&&(DANG_DOC||Date.now()<(PET.tipDen||0));
  fab.innerHTML=pxSvg()+(n?`<span class="pbadge">${n}</span>`:"")+(tip?`<div class="ptip">${DANG_DOC?"Đang đọc, chờ mình xíu nha…":(PET.msg||petLoi())}</div>`:"");
  if(!PET_MO){ if(pc) pc.remove(); return; }
  const giu=pc&&pc.querySelector("#po")?pc.querySelector("#po").value:"", fo=document.activeElement&&document.activeElement.id==="po";
  if(!pc){ pc=document.createElement("div"); pc.id="petchat"; pc.setAttribute("role","dialog"); pc.setAttribute("aria-label","Chat nhanh với Bé Sổ"); document.body.appendChild(pc); }
  const hoi=S.tx.filter(t=>S.hoi.includes(t.id)&&(t.tt==="cho_duyet"||t.tt==="trung")).slice(0,2);
  const ms=S.chat.slice(-6).map(m=>`<div class="msg ${m.me?"me":""}"><div class="who">${m.me?"Bạn":"Bé Sổ"}</div>${m.t}</div>`).join("")+hoi.map(hoiCard).join("");
  pc.innerHTML=`<div class="pc-head"><span class="pc-av">${pxSvg()}</span><div><b>Bé Sổ</b><small>${DANG_DOC?"đang đọc…":n?`${n} khoản chờ duyệt`:"trợ lý ghi sổ của bạn"}</small></div><a href="#tro-ly" class="pc-mo" data-act="petmo">Mở rộng</a><button class="pc-x" data-act="petdong" aria-label="Đóng khung chat">×</button></div>
   <div class="pc-body" id="pcbody">${ms||`<div class="msg"><div class="who">Bé Sổ</div>${petLoi()}</div>`}</div>
   <div class="pc-in"><textarea id="po" rows="1" placeholder="Nhắn Bé Sổ…" aria-label="Tin nhắn cho Bé Sổ"></textarea><input type="file" id="pfanh" accept="image/*" hidden><button class="btn sm ghost" data-act="petanh" aria-label="Gửi ảnh">${ic("cam",20)}</button><button class="btn pri sm" data-act="petgui" aria-label="Gửi">${ic("send",18)}</button></div>`;
  const o=pc.querySelector("#po"); o.value=giu; if(fo) o.focus();
  const b=pc.querySelector("#pcbody"); b.scrollTop=b.scrollHeight; datPanel(); }
addEventListener("resize",()=>petRender());
document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&PET_MO) moPet(false); if(e.target.id==="po"&&e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); const v=e.target.value; e.target.value=""; gui(v); } });
document.addEventListener("change",e=>{ if(e.target&&e.target.id==="pfanh"&&e.target.files&&e.target.files[0]) guiAnh(e.target.files[0]); });
'''
R('''document.addEventListener("keydown",e=>{
  if(e.target.id==="o"''', PET_JS + '''document.addEventListener("keydown",e=>{
  if(e.target.id==="o"''')
R('''  else if(a.goiy){ gui(a.goiy); }''', '''  else if(a.goiy){ gui(a.goiy); }
  else if(a.act==="petgui"){ const o=document.getElementById("po"); const v=o?o.value:""; if(o) o.value=""; gui(v); }
  else if(a.act==="petdong"){ moPet(false); }
  else if(a.act==="petmo"){ PET_MO=false; petRender(); }
  else if(a.act==="petanh"){ const f=document.getElementById("pfanh"); if(f){ f.value=""; f.click(); } }''')
# render() luôn vẽ lại Bé Sổ
R('''document.querySelectorAll(".login>*").forEach((el,i)=>el.style.setProperty("--i",i)); return; }''',
  '''document.querySelectorAll(".login>*").forEach((el,i)=>el.style.setProperty("--i",i)); petRender(); return; }''')
R('''  if(cur==="quy-tac") thuDoc();
}''', '''  if(cur==="quy-tac") thuDoc();
  petRender();
}''')
open(p, 'w', encoding='utf-8').write(s)

CSS = r'''
/* ===== Góp ý lần 2: Cài đặt xổ xuống, Bé Sổ nổi, Chờ duyệt mới ===== */
select{appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%236B6880' stroke-width='2' fill='none' stroke-linecap='round'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 14px center;padding-right:36px!important;cursor:pointer}
.trohead{display:flex;gap:18px;align-items:flex-end;justify-content:space-between;flex-wrap:wrap;margin-bottom:14px}
.trohead .petstat{flex:1;min-width:280px;max-width:560px}
.accds{display:flex;flex-direction:column;gap:12px}
details.acc{padding:0;overflow:hidden}
details.acc>summary{list-style:none;display:flex;align-items:center;gap:14px;padding:14px 18px;cursor:pointer;border-radius:inherit;transition:background .2s}
details.acc>summary::-webkit-details-marker{display:none}
details.acc>summary:hover{background:var(--brand-soft)}
.acct{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.acct b{font-size:1rem}
.acct small{color:var(--muted);font-size:.8rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.accv{width:10px;height:10px;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:rotate(45deg);transition:transform .25s;margin:0 6px 4px 0;flex:0 0 auto}
details[open]>summary .accv{transform:rotate(225deg);margin-bottom:-4px}
.accb{padding:14px 18px 18px;border-top:1px dashed var(--hair);animation:msgIn .3s ease both}
.subgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.subbox{padding:12px 14px;border-radius:16px;background:var(--glass-2);border:1px solid var(--line)}
.cdtom{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:14px 18px}
.cdso{display:flex;gap:28px;flex-wrap:wrap}.cdso .l{display:block;font-size:.74rem;color:var(--muted)}.cdso b{font-size:1.1rem}
.cdds{display:flex;flex-direction:column;gap:12px}
.card.cd{padding:16px 18px;border-left:4px solid var(--brand-2)}
.card.cd.cdtrung{border-left-color:#F2BE45}
.cdmain{display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:14px;align-items:start}
.cdic{width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--brand-soft)}
.cdic.l-ban_hang{background:rgba(98,195,167,.18)}.cdic.l-nhap_hang{background:rgba(243,148,109,.18)}.cdic.l-ca_nhan{background:rgba(116,145,236,.18)}
.cdtop{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.cdtien{font-size:1.3rem;font-weight:800;margin-right:4px}.cdtien.am{color:#D9536F}
.cdmt{margin-top:4px;font-size:.92rem}
.cdmeta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:.8rem;color:var(--muted);margin-top:6px}
.tcbar{display:inline-block;width:54px;height:6px;border-radius:99px;background:var(--hair);overflow:hidden}.tcbar i{display:block;height:100%;border-radius:99px}
.cdai{display:flex;gap:6px;align-items:flex-start;margin-top:8px;padding:7px 10px;border-radius:12px;background:var(--brand-soft);font-size:.82rem;line-height:1.4}
.cdai.warn{background:rgba(242,190,69,.2)}
.cdbtn{display:flex;flex-direction:column;gap:6px;min-width:118px}
.cdbtn .btn.on{border-color:var(--brand-2)}
.cd .dsua{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:14px;padding-top:14px;border-top:1px dashed var(--hair);animation:msgIn .3s ease both}
.cd .dsua[hidden]{display:none}
.cdtrong{display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;padding:36px 18px}
#petfab{position:fixed;z-index:70;width:92px;height:82px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;filter:drop-shadow(0 8px 10px rgba(60,40,140,.3));outline-offset:4px}
#petfab svg{width:100%;height:100%;overflow:visible;display:block}
#petfab.keo{cursor:grabbing}
#petfab.keo .px-than{animation:pxLac .24s steps(2) infinite}
.px-than{animation:pxNhun 1.3s steps(2) infinite;transform-box:fill-box;transform-origin:50% 100%}
.px-E{transform-box:fill-box;transform-origin:center;animation:pxChop 4.2s steps(1) infinite}
.px-H,.px-HM,.px-hoi,.px-cham{display:none}
#petfab.vui .px-E,#petfab.vui .px-M,.pc-av .px-H{display:none}
#petfab.vui .px-H,#petfab.vui .px-HM{display:inline}
#petfab.vui .px-than{animation:pxNhay .45s steps(3) 3,pxNhun 1.3s steps(2) 1.4s infinite}
#petfab.hoi .px-hoi{display:inline;animation:pxNhun .8s steps(2) infinite}
#petfab.nghi .px-cham{display:inline}
#petfab.nghi .px-cham rect{animation:pxCham 1s steps(2) infinite}
#petfab.nghi .px-cham rect:nth-child(2){animation-delay:.2s}#petfab.nghi .px-cham rect:nth-child(3){animation-delay:.4s}
@keyframes pxNhun{0%{transform:translateY(0)}50%{transform:translateY(-1px)}}
@keyframes pxChop{0%{transform:scaleY(1)}95%{transform:scaleY(.15)}}
@keyframes pxNhay{0%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes pxLac{0%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
@keyframes pxCham{0%{opacity:.25}50%{opacity:1}}
.pbadge{position:absolute;top:0;right:4px;min-width:20px;height:20px;border-radius:10px;background:#EE8099;color:#fff;font-size:.72rem;font-weight:800;display:grid;place-items:center;padding:0 5px;border:2px solid #fff;pointer-events:none}
.ptip{position:absolute;bottom:calc(100% + 4px);right:0;width:max-content;max-width:230px;padding:8px 12px;border-radius:14px 14px 4px 14px;background:#fff;color:#1E1B2E;font-size:.8rem;line-height:1.4;box-shadow:0 10px 24px -10px rgba(60,40,140,.5);animation:msgIn .3s ease both;pointer-events:none}
#petchat{position:fixed;z-index:69;display:flex;flex-direction:column;height:min(460px,72vh);border-radius:22px;background:color-mix(in srgb,var(--bg) 94%,transparent);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid var(--line);box-shadow:0 24px 60px -18px rgba(60,40,140,.5);overflow:hidden;animation:msgIn .25s ease both}
.pc-head{display:flex;align-items:center;gap:10px;padding:10px 10px 10px 12px;border-bottom:1px solid var(--hair)}
.pc-av{width:38px;height:34px;flex:0 0 38px}.pc-av svg{width:100%;height:100%}
.pc-head>div{flex:1;min-width:0;line-height:1.15}.pc-head small{display:block;color:var(--muted);font-size:.72rem}
.pc-mo{font-size:.78rem;font-weight:700;text-decoration:none;padding:6px 8px;border-radius:10px}
.pc-mo:hover{background:var(--brand-soft)}
.pc-x{border:0;background:transparent;font-size:1.5rem;line-height:1;cursor:pointer;color:var(--muted);width:34px;height:34px;border-radius:10px}
.pc-x:hover{background:var(--brand-soft);color:var(--fg)}
.pc-body{flex:1;overflow:auto;padding:10px;display:flex;flex-direction:column;gap:8px}
.pc-body .msg{max-width:100%;font-size:.86rem;margin:0}
.pc-body .btn.sm{padding:5px 9px;font-size:.78rem}.pc-body .btn.sm svg{width:16px;height:16px}
.pc-in{display:flex;gap:6px;align-items:center;padding:8px;border-top:1px solid var(--hair)}
.pc-in textarea{flex:1;min-width:0;height:40px;min-height:40px;resize:none;border-radius:14px;padding:9px 11px}
@media (max-width:900px){.subgrid{grid-template-columns:1fr}.cd .dsua{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.cdmain{grid-template-columns:44px minmax(0,1fr)}.cdic{width:44px;height:44px}.cdbtn{grid-column:1/-1;flex-direction:row;flex-wrap:wrap}.cdbtn .btn{flex:1}.cdso{gap:16px}#petfab{width:72px;height:64px}#petfab.mo{display:none}}
@media (prefers-reduced-motion:reduce){#petfab *{animation:none!important}}
'''
open(css_p, 'a', encoding='utf-8').write(CSS)
print('OK', p)
