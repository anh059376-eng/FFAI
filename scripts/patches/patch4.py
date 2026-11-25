W='/tmp/claude-0/web/'
s=open(W+'demo_tpl_v1_backup.html',encoding='utf-8').read()
auth=open(W+'parts/auth.js',encoding='utf-8').read(); ui=open(W+'parts/ui_auth.js',encoding='utf-8').read()
def R(a,b,cnt=1):
    global s
    n=s.count(a); assert n==cnt,(n,a[:80]); s=s.replace(a,b)
R('const NGUONG_MD = 1_000_000_000, MUC_CANH_BAO = .8, NGUONG_TU_GHI = .8, SO_NGAY_KHOP = 1;','const NGUONG_MD = 1_000_000_000, SO_NGAY_KHOP = 1; let MUC_CANH_BAO = .8, NGUONG_TU_GHI = .8; // quản trị viên đặt riêng cho từng hộ')
R('const THUE_SAN=.015;','let THUE_SAN=.015;')
# trạng thái
i=s.index('// ===== Trạng thái ====='); j=s.index('const HOM_NAY')
old=s[i:j]
new=auth+'\n// ===== Trạng thái (sổ riêng của từng tài khoản) =====\nlet S;\n'+old[old.index('function moi()'):old.index('try{ S = JSON')].replace('{role:"",tx:[]','{tx:[]').replace(',tk:JSON.parse(JSON.stringify(TK_MD)),',',').replace('hoi:[],legal:[],heso:1','hoi:[],heso:1')+'function luu(){ if(APP==="admin"){ if(HT) AUTH.luuHT(HT).catch(e=>toast(e.message)); return; } if(ME&&S) AUTH.luuSo(S); }\n'
assert 'role:' not in new.split('let S;')[1] and 'legal' not in new.split('let S;')[1]
s=s[:i]+new+s[j:]
R('function log(hd,ct){ S.log.unshift({t:new Date().toLocaleString("vi-VN"),vt:S.role||"khach",hd,ct:ct?JSON.stringify(ct):""}); S.log=S.log.slice(0,400); }',
  'function log(hd,ct){ if(APP==="admin") return logHT(hd,ct); S.log.unshift({t:new Date().toLocaleString("vi-VN"),ts:Date.now(),vt:"nguoi_ban",ai:ME&&ME.email,hd,ct:ct?JSON.stringify(ct):""}); S.log=S.log.slice(0,400); }')
R('(S.tk[l]||[])','(HT.tk[l]||[])',2)
R('S.tk[l]','HT.tk[l]',2)
R('S.tk=JSON.parse(JSON.stringify(TK_MD))','HT.tk=JSON.parse(JSON.stringify(TK_MD)); logHT("Khôi phục từ khóa mặc định")')
s=s.replace('S.legal','HT.legal')
# trang
R('''["nhat-ky","clip","Nhật ký","Quản trị"],["tong-quan","home","Tổng quan","Xem như người bán"],["hoi-dap","law","Hỏi đáp quy định","Xem như người bán"]];''',
  '''["nhat-ky","clip","Nhật ký","Quản trị"]];''')
R('const PAGES_ADMIN=[["quan-tri","shield","Bảng điều khiển","Quản trị"],','const PAGES_ADMIN=[["quan-tri","shield","Bảng điều khiển","Quản trị"],["tai-khoan","user","Tài khoản & hộ KD","Quản trị"],')
R('"nhat-ky":pNhatKy};','"nhat-ky":pNhatKy,"tai-khoan":pTaiKhoan};')
# dashboard quản trị: gộp toàn hệ thống
i=s.index('function pQuanTri(){'); j=s.index('const VT={')
s=s[:i]+r'''function pQuanTri(){
  const TX=tatCaTx(), LG=tatCaLog(), nb=ADM.ds.filter(a=>a.role==="nguoi_ban");
  const tong=TX.length, tuGhi=TX.filter(t=>t.tt==="da_ghi"&&t.tc<1).length, duyet=LG.filter(l=>l.hd==="Duyệt giao dịch"), sua=duyet.filter(l=>(l.ct||"").includes('"sua":true')).length;
  const tc=TX.filter(t=>t.tc<1), bins=[["<50%",0,.5],["50–80%",.5,.8],["80–95%",.8,.95],["≥95%",.95,1]].map(([k,a,b])=>[k,tc.filter(t=>t.tc>=a&&t.tc<b).length]);
  const mx=Math.max(1,...bins.map(b=>b[1])), tts=Object.keys(TT).map(k=>[TT[k],TX.filter(t=>t.tt===k).length]), mx2=Math.max(1,...tts.map(x=>x[1]));
  const choTong=TX.filter(t=>t.tt==="cho_duyet"||t.tt==="trung").length;
  const gan=nb.map(a=>({a,t:tomTatSo(ADM.so[a.id],a.cfg)})).filter(x=>x.t.tl>=x.a.cfg.canh_bao).sort((x,y)=>y.t.tl-x.t.tl);
  const moiDK=nb.filter(a=>a.tao_luc&&Date.now()-new Date(a.tao_luc)<7*864e5).length;
  return `<div><div class="ph"><span class="chip">${ic("shield",30)}</span><h1>Bảng điều khiển quản trị</h1></div><p class="sub">Số liệu gộp từ ${nb.length} tài khoản người bán: chất lượng đọc, hộ sắp chạm ngưỡng, dữ liệu pháp lý và hoạt động.</p></div>
  <div class="grid g4">${kpiCard("user","Tài khoản người bán",`${nb.length}`,`${moiDK} đăng ký trong 7 ngày`,null)}
  <div class="card kpi"><div class="top"><span class="chip">${ic("receipt",30)}</span></div><div class="l">Giao dịch toàn hệ thống</div><div class="v" data-count="${tong}" data-fmt="int">${tong}</div><div class="s">${tuGhi} khoản tự ghi · ${choTong} đang chờ người bán</div></div>
  <div class="card kpi"><div class="row" style="flex-wrap:nowrap;justify-content:space-between"><div><div class="l">Tỷ lệ người bán phải sửa</div><div class="s">${sua}/${duyet.length} lần duyệt có sửa</div></div>${ring(duyet.length?sua/duyet.length*100:0,"var(--c2)",84)}</div></div>
  <div class="card kpi"><div class="top"><span class="chip">${ic("doc",30)}</span></div><div class="l">Văn bản pháp lý</div><div class="v">${HT.legal.length}</div><div class="s">${doanLuat().length} đoạn tra cứu</div></div></div>
  ${LA_DEMO?`<div class="alert a-warn">${ic("lock",26)}<span><b>Chế độ demo.</b> Tài khoản và sổ của mọi người bán đang lưu trong trình duyệt này, nên bảng này chỉ thấy các tài khoản đăng ký trên cùng máy. Khi cấu hình Supabase, dữ liệu nằm trên máy chủ và mail xác nhận được gửi thật.</span></div>`:""}
  ${HT.legal.length?"":`<div class="alert a-bad">${ic("stop",26)}<span><b>Thiếu dữ liệu pháp lý.</b> Hỏi đáp của người bán chưa có văn bản gốc nào. Vào Văn bản pháp lý để nạp.</span></div>`}
  <div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Hộ cần chú ý</h3><a href="#tai-khoan" class="btn sm" style="text-decoration:none">Quản lý tài khoản</a></div>
   ${gan.length?`<div class="tblw" style="margin-top:10px"><table><thead><tr><th>Hộ kinh doanh</th><th class="n">Doanh thu năm</th><th class="n">Ngưỡng</th><th class="n">% ngưỡng</th><th></th></tr></thead><tbody>${gan.map(({a,t})=>`<tr><td><b>${esc(a.ten_ho||a.email)}</b><div class="sub" style="font-size:.78rem">${esc(a.email)}</div></td><td class="n">${gon(t.dt)}</td><td class="n">${gon(a.cfg.nguong)}</td><td class="n">${pill((t.tl*100).toFixed(1)+"%",t.tl>=1?"p-bad":"p-warn")}</td><td><button class="btn sm" data-tksel="${a.id}" data-di="1">Xem</button></td></tr>`).join("")}</tbody></table></div>`:'<p class="sub" style="margin:.5em 0 0">Chưa có hộ nào vượt mức cảnh báo sớm đã đặt.</p>'}</div>
  <div class="grid g2"><div class="card"><h3>Trạng thái giao dịch</h3>${tts.map(([k,v])=>`<div style="margin:8px 0"><div class="row" style="justify-content:space-between;font-size:.86rem"><span>${k}</span><b>${v}</b></div><div class="hbar"><div style="width:${v/mx2*100}%;background:var(--c1)"></div></div></div>`).join("")}</div>
  <div class="card"><h3>Phân bố độ tin cậy khi đọc</h3>${bins.map(([k,v])=>`<div style="margin:8px 0"><div class="row" style="justify-content:space-between;font-size:.86rem"><span>${k}</span><b>${v}</b></div><div class="hbar"><div style="width:${v/mx*100}%;background:var(--c4)"></div></div></div>`).join("")}<p class="sub" style="font-size:.8rem">Ngưỡng tự ghi mặc định 80%, chỉnh riêng từng hộ ở trang Tài khoản.</p></div></div>
  <div class="card"><h3>Hoạt động gần đây</h3>${logTbl(LG.slice(0,8))}</div>`+foot;
}
'''+s[j:]
R('''<tr><td>${esc(l.t)}</td><td>${VT[l.vt]||l.vt}</td>''','''<tr><td>${esc(l.t)}</td><td>${VT[l.vt]||l.vt}${l.ai?`<div class="sub" style="font-size:.76rem">${esc(l.ai)}</div>`:""}</td>''')
R('<th>Vai trò</th><th>Hành động</th>','<th>Tài khoản</th><th>Hành động</th>')
R('<div class="card">${logTbl(S.log)}</div>','<div class="card">${logTbl(APP==="admin"?tatCaLog().slice(0,300):S.log)}</div>')
R('<tr><td>Ngưỡng doanh thu năm mặc định</td><td>1 tỷ</td><td>Người bán đổi được trong Cài đặt</td></tr><tr><td>Mức cảnh báo sớm</td><td>80%</td><td>So với ngưỡng</td></tr>\n  <tr><td>Ngưỡng tự ghi sổ</td><td>80%</td><td>Thấp hơn thì vào hàng chờ duyệt</td></tr>',
  '<tr><td>Ngưỡng doanh thu năm mặc định</td><td>1 tỷ</td><td>Đặt riêng từng hộ ở trang Tài khoản</td></tr><tr><td>Mức cảnh báo sớm mặc định</td><td>80%</td><td>So với ngưỡng, đặt riêng từng hộ</td></tr>\n  <tr><td>Ngưỡng tự ghi sổ mặc định</td><td>80%</td><td>Thấp hơn thì vào hàng chờ duyệt</td></tr>')
# cài đặt người bán
i=s.index('function pCaiDat(){'); j=s.index('// ===== Quản trị =====')
s=s[:i]+r'''function pCaiDat(){
  const c=ME.cfg;
  return `<div><div class="ph"><span class="chip">${ic("gear",30)}</span><h1>Cài đặt</h1></div><p class="sub">Hồ sơ hộ kinh doanh, tài khoản và dữ liệu.</p></div>
  <div class="grid g2"><div class="card"><h3>Hồ sơ</h3><label for="ten">Tên hộ / cá nhân kinh doanh</label><input id="ten" type="text" value="${esc(S.cfg.ten)}">
   <p class="sub" style="font-size:.84rem">Email đăng nhập: <b>${esc(ME.email)}</b></p><button class="btn pri" data-act="luucd">Lưu hồ sơ</button></div>
  <div class="card"><h3>Cấu hình do quản trị viên đặt</h3><div class="grid g2" style="gap:10px">${[["Ngành nghề",NGANH[c.nganh]||c.nganh],["Thuế sàn khấu trừ (ước tính)",(THUE_SAN*100).toFixed(1).replace(".",",")+"%"],["Ngưỡng doanh thu năm",gon(c.nguong)],["Cảnh báo sớm từ",Math.round(c.canh_bao*100)+"% ngưỡng"],["Tự ghi sổ khi chắc từ",Math.round(c.tu_ghi*100)+"%"],["Nguồn được kết nối",c.nguon?c.nguon.length+" nguồn":"Tất cả"]].map(([l,v])=>`<div class="mini"><div class="l">${l}</div><b>${esc(v)}</b></div>`).join("")}</div>
   <p class="sub" style="font-size:.8rem;margin-bottom:0">Thấy chưa đúng với hộ của bạn (ví dụ bạn bán dịch vụ, không bán hàng hóa)? Báo quản trị viên để chỉnh.</p></div></div>
  <div class="card"><h3>Đổi mật khẩu</h3><div class="grid g4" style="align-items:end"><div class="fld"><label for="mk_cu">Mật khẩu hiện tại</label><input id="mk_cu" type="password" autocomplete="current-password"></div><div class="fld"><label for="mk_moi">Mật khẩu mới</label><input id="mk_moi" type="password" autocomplete="new-password"></div><div class="fld"><label for="mk_moi2">Nhập lại</label><input id="mk_moi2" type="password" autocomplete="new-password"></div><button class="btn" data-act="doimk">${ic("lock",20)}Đổi mật khẩu</button></div></div>
  <div class="grid g2"><div class="card"><b>Dữ liệu mẫu</b><p class="sub" style="font-size:.88rem">Shop thời trang giả lập, khoảng 40 triệu/tháng.</p><button class="btn" data-act="mau">Nạp dữ liệu mẫu</button></div>
  <div class="card"><b>Sao lưu và khôi phục</b><p class="sub" style="font-size:.88rem">${LA_DEMO?"Bản demo lưu sổ theo tài khoản nhưng vẫn nằm trong trình duyệt này. Tải file sao lưu để mang sang máy khác.":"Sổ đã lưu trên máy chủ theo tài khoản. File sao lưu để bạn tự giữ một bản."}</p><div class="row"><button class="btn pri chicotai" data-act="saoluu">${ic("cloud",20)}Tải file sao lưu</button><label class="btn" style="margin:0;cursor:pointer">${ic("plus",20)}Khôi phục từ file<input type="file" id="khoiphuc" accept=".json,application/json" hidden></label></div></div>
  <div class="card"><b>Xóa dữ liệu sổ</b><p class="sub" style="font-size:.88rem">Xóa toàn bộ giao dịch của tài khoản này và bắt đầu lại. Tài khoản vẫn giữ.</p><button class="btn" data-act="reset" id="btnreset">Xóa và bắt đầu lại</button></div></div>`+foot;
}
'''+s[j:]
# đăng nhập cũ -> màn tài khoản
i=s.index('function pLogin(){'); j=s.index('function tabbar(')
s=s[:i]+ui+'\n'+s[j:]
R('const chinh=S.role==="quan_tri"?["quan-tri","van-ban","quy-tac","nhat-ky"]','const chinh=APP==="admin"?["quan-tri","tai-khoan","van-ban","nhat-ky"]')
R('''if(!S.role){ root.innerHTML=`<div class="${LASTPAGE!=="login"?"anim":""}"><div class="wrap" style="max-width:none">${pLogin()}</div></div>`; LASTPAGE="login";''',
  '''if(!ME){ root.innerHTML=`<div class="${LASTPAGE!=="login"?"anim":""}"><div class="wrap" style="max-width:none">${pAuth()}</div></div>`; LASTPAGE="login";''')
R('const pages=S.role==="quan_tri"?PAGES_ADMIN:PAGES_SELLER;','const pages=APP==="admin"?PAGES_ADMIN:PAGES_SELLER;')
R('''${S.role==="quan_tri"?ic("shield",24)+"Quản trị hệ thống":ic("store",24)+esc(S.cfg.ten||"Hộ kinh doanh")}</span></div>''',
  '''${APP==="admin"?ic("shield",24)+"Quản trị hệ thống":ic("store",24)+esc(S.cfg.ten||ME.ten_ho||"Hộ kinh doanh")}</span><div class="sub" style="font-size:.74rem;margin-top:4px;overflow-wrap:anywhere">${esc(ME.email)}</div></div>''')
R('${S.role==="nguoi_ban"?`<div class="sidebox"','${APP==="user"?`<div class="sidebox"')
R('''<button class="sidebtn" data-act="logout">${ic("out",20,"inl")}Đăng xuất</button></aside>''','''<button class="sidebtn" data-act="logout">${ic("out",20,"inl")}Đăng xuất</button>${APP==="user"?`<a class="sidelink" href="admin.html">Trang quản trị →</a>`:`<a class="sidelink" href="./">← Trang người bán</a>`}</aside>''')
# xử lý click
R('''  if(a.act==="seller"){ S.role="nguoi_ban"; log("Đăng nhập"); luu(); location.hash="tong-quan"; render(); }
  else if(a.act==="admin"){ if(document.getElementById("mk").value==="admin"){ S.role="quan_tri"; log("Đăng nhập"); luu(); location.hash="quan-tri"; render(); } else document.getElementById("mkerr").textContent="Sai mật khẩu."; }
  else if(a.act==="logout"){ S.role=""; luu(); history.replaceState(null,"",location.pathname+location.search); render(); }''',
'''  if(a.act&&(a.act.startsWith("a_")||a.act==="doimk")){ e.preventDefault(); xuLyAuth(a,b); return; }
  if(APP==="admin"&&(a.tksel!==undefined||["tktai","tkxn","tkluu"].includes(a.act))){ if(a.di){ location.hash="tai-khoan"; } xuLyAdmin(a,b); return; }
  if(a.act==="logout"){ (async()=>{ try{ log("Đăng xuất"); luu(); await AUTH.dangXuat(); }catch(err){} ME=null; S=null; AV={mode:"dang-nhap",email:""}; TK_SEL=""; history.replaceState(null,"",location.pathname+location.search); render(); })(); return; }''')
R('''S.cfg.ten=document.getElementById("ten").value.trim(); S.cfg.nguong=Math.max(1,Math.round(+document.getElementById("ng").value||NGUONG_MD)); log("Lưu hồ sơ",{nguong:S.cfg.nguong});''',
  '''S.cfg.ten=document.getElementById("ten").value.trim(); ME.ten_ho=S.cfg.ten; AUTH.capNhatTK(ME.id,{ten_ho:S.cfg.ten}).catch(()=>{}); log("Lưu hồ sơ",{ten:S.cfg.ten});''')
R('''if(b.dataset.confirm){ S=moi(); luu();''','''if(b.dataset.confirm){ S=moi(); S.cfg.ten=ME.ten_ho||""; apDungCfg(); log("Xóa dữ liệu sổ"); luu();''')
R('''const role=S.role; S=d.S; S.role=role; S.kn=S.kn||{};''','''S=d.S; delete S.role; delete S.tk; delete S.legal; S.cfg=S.cfg||{}; apDungCfg(); S.log=S.log||[]; S.kn=S.kn||{};''')
R('''  if(e.target.id==="mk"&&e.key==="Enter"){ document.querySelector('[data-act="admin"]').click(); }''',
  '''  if(e.key==="Enter"&&e.target.tagName==="INPUT"&&e.target.closest(".authcard")){ e.preventDefault(); document.querySelector(".authcard .btn.pri")?.click(); }
  if(e.target.id==="tkloc"&&e.key==="Enter"){ TK_LOC=e.target.value; render(); }''')
R('''  if(e.target.id==="ky"){ KY=e.target.value; render(); }''','''  if(e.target.id==="ky"){ KY=e.target.value; render(); }
  if(e.target.id==="tkloc"){ TK_LOC=e.target.value; render(); }
  if(e.target.id==="tktt"){ TK_TT=e.target.value; render(); }''')
# nguồn được phép
R('${NH.map(x=>knCard(x[0])).join("")}','${NH.filter(x=>duoc(x[0])).map(x=>knCard(x[0])).join("")}')
R('${SAN.map(x=>knCard(x[0])).join("")}','${SAN.filter(x=>duoc(x[0])).map(x=>knCard(x[0])).join("")}')
R('SAN.concat(NH).forEach(x=>{ if(S.kn[x[0]]?.on){','SAN.concat(NH).forEach(x=>{ if(S.kn[x[0]]?.on&&duoc(x[0])){')
R('function pKetNoi(){','const duoc=k=>{ const n=ME&&ME.cfg&&ME.cfg.nguon; return !n||n.includes(k); };\nfunction pKetNoi(){')
# khởi động
R('window.addEventListener("hashchange",render);\nrender();','''window.addEventListener("hashchange",render);
document.getElementById("root").innerHTML='<div class="boot"><span class="spin"></span>Đang mở Sổ Sách AI…</div>';
(async()=>{ try{ ME=await AUTH.init(); if(ME) await napPhien(); }catch(e){ console.error(e); ME=null; AV.loi=e.message; } render(); if(AV.loi) bao(esc(AV.loi)); })();''')
R('Bản demo chạy trong trình duyệt, viết lại bằng JavaScript từ đồ án Python (Streamlit). Dữ liệu chỉ lưu trên máy bạn.','Bản demo chạy trong trình duyệt, viết lại bằng JavaScript từ đồ án Python (Streamlit). ${LA_DEMO?"Chế độ demo: tài khoản và sổ lưu trong trình duyệt này.":"Tài khoản và sổ lưu trên máy chủ."}')
css=r'''
/* ===== Tài khoản ===== */
input[type=email]{background:var(--glass-hi);border:1px solid var(--line);border-radius:16px;padding:9px 12px;width:100%}
.gauth{grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);align-items:start}
.authcard{display:flex;flex-direction:column;gap:12px}.authcard .fld{margin:0}
.fld label{margin-bottom:4px}.btn.wide{width:100%;justify-content:center}
.alinks{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:.88rem}.alinks a{color:var(--vio)}
.chk{display:flex;gap:8px;align-items:flex-start;font-size:.85rem;color:var(--fg);margin:0;cursor:pointer}.chk input{margin-top:3px;accent-color:var(--brand)}
.chkgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px 12px}
input.otp{font-size:1.5rem;letter-spacing:.5em;text-align:center;font-weight:700}
.hopthu{border:1.5px dashed color-mix(in srgb,var(--brand) 45%,transparent)}
.mail{padding:10px 12px;border-radius:14px;background:var(--glass-hi);border:1px solid var(--line);margin-top:8px;font-size:.88rem}
.mail .ma{font-weight:800;letter-spacing:.18em;color:var(--vio);font-size:1.05rem}
.spin{width:16px;height:16px;border-radius:50%;border:2.5px solid currentColor;border-right-color:transparent;display:inline-block;animation:quay .8s linear infinite;margin-right:8px;vertical-align:-3px}
@keyframes quay{to{transform:rotate(360deg)}}
.boot{min-height:60vh;display:flex;align-items:center;justify-content:center;color:var(--muted)}
.mini{padding:10px 12px;border-radius:14px;background:var(--glass-hi);border:1px solid var(--line)}.mini .l{font-size:.76rem;color:var(--muted)}.mini b{font-size:1rem}
tr.sel td{background:var(--brand-soft)}
.sidelink{display:block;text-align:center;font-size:.8rem;color:var(--muted);margin-top:8px;text-decoration:none}.sidelink:hover{color:var(--vio)}
@media (max-width:760px){.gauth{grid-template-columns:1fr}.sidelink{display:none}}
'''
k=s.index('</style>'); s=s[:k]+css+s[k:]
assert 'pLogin' not in s and 'S.role=' not in s and 'S.role&&' not in s
open(W+'demo_tpl.html','w',encoding='utf-8').write(s); print('ok',len(s))
# sửa sau kiểm tra
s=open(W+'demo_tpl.html',encoding='utf-8').read()
R('"quan-tri":"Bảng","van-ban"','"quan-tri":"Bảng","tai-khoan":"Tài khoản","van-ban"')
R('async function vaoHeThong(me,loiChao){ ME=me; await napPhien();','async function vaoHeThong(me,loiChao){ ME=me; await napPhien(); log("Đăng nhập"); luu();')
s=s.replace('(t.tl*100).toFixed(1)+"%"','pct(t.tl)')
R('function tomTatSo(','const pct=x=>(x*100).toFixed(1).replace(".",",")+"%";\nfunction tomTatSo(')
open(W+'demo_tpl.html','w',encoding='utf-8').write(s); print('fix ok')
