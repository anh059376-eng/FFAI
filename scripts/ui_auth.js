// ===== Màn hình tài khoản =====
let AV={mode:"dang-nhap",email:""}, BAN=false, CHO_GUI=0;
function hopThuHtml(){ if(!LA_DEMO) return "";
  const ds=AUTH.hopThu(AV.email?chuanEmail(AV.email):"").slice(0,4);
  return `<div class="card hopthu"><div class="row" style="justify-content:space-between"><b>${ic("chat",22)} Hộp thư mô phỏng</b>${pill("Chế độ demo","p-vio")}</div>
   <p class="sub" style="font-size:.8rem;margin:.3em 0 .6em">Bản demo chưa nối dịch vụ gửi mail thật. Email lẽ ra gửi đi sẽ hiện ở đây. Khi cấu hình Supabase, mã được gửi thật vào hộp thư.</p>
   ${ds.length?ds.map(m=>`<div class="mail"><div class="sub" style="font-size:.76rem">${esc(m.luc)} · tới ${esc(m.den)}</div><b>${esc(m.tieu_de)}</b><div>Mã của bạn: <span class="ma">${esc(m.ma)}</span> · hiệu lực 10 phút</div></div>`).join(""):'<p class="sub" style="font-size:.82rem;margin:0">Chưa có thư nào.</p>'}</div>`; }
function oNhap(id,nhan,type="text",extra=""){ return `<div class="fld"><label for="${id}">${nhan}</label><input id="${id}" type="${type}" ${extra}></div>`; }
function pAuth(){
  const qt=APP==="admin", m=AV.mode, em=esc(AV.email);
  const tieuDe={"dang-nhap":qt?"Đăng nhập quản trị":"Đăng nhập","dang-ky":"Tạo tài khoản","xac-nhan":"Xác nhận email","quen":"Quên mật khẩu","dat-lai":"Đặt mật khẩu mới"}[m];
  let f="";
  if(m==="dang-nhap") f=`${oNhap("a_email","Email","email",`autocomplete="username" value="${em}" placeholder="ban@vidu.com"`)}${oNhap("a_mk","Mật khẩu","password",'autocomplete="current-password"')}
    <button class="btn pri wide" data-act="a_dangnhap">${ic(qt?"shield":"lock",20)}Đăng nhập</button>
    <div class="alinks"><a href="#" data-act="a_mode" data-m="quen">Quên mật khẩu?</a>${qt?"":`<a href="#" data-act="a_mode" data-m="dang-ky">Chưa có tài khoản? <b>Đăng ký</b></a>`}</div>
    ${qt&&LA_DEMO?`<p class="sub" style="font-size:.8rem;margin-top:10px">Tài khoản quản trị mẫu của bản demo: <b>admin@sosach.vn</b> / <b>Admin@2026</b>. Khi triển khai thật, quản trị viên được cấp quyền trong cơ sở dữ liệu.</p>`:""}`;
  if(m==="dang-ky") f=`${oNhap("a_ten","Tên hộ kinh doanh","text",'autocomplete="organization" placeholder="vd: Shop thời trang Lan"')}${oNhap("a_email","Email","email",`autocomplete="email" value="${em}" placeholder="ban@vidu.com"`)}
    <div class="grid g2" style="gap:10px">${oNhap("a_mk","Mật khẩu","password",'autocomplete="new-password"')}${oNhap("a_mk2","Nhập lại mật khẩu","password",'autocomplete="new-password"')}</div>
    <p class="sub" style="font-size:.78rem;margin:0">Ít nhất 8 ký tự, có cả chữ và số.</p>
    <label class="chk"><input type="checkbox" id="a_dongy"> Tôi hiểu Sổ Sách AI hỗ trợ ghi sổ và cảnh báo, không phải tư vấn thuế, không nộp tờ khai thay.</label>
    <button class="btn pri wide" data-act="a_dangky">${ic("check",20)}Đăng ký và nhận mã xác nhận</button>
    <div class="alinks"><a href="#" data-act="a_mode" data-m="dang-nhap">Đã có tài khoản? <b>Đăng nhập</b></a></div>`;
  if(m==="xac-nhan") f=`<p class="sub">Mã gồm 6 chữ số đã gửi tới <b>${em}</b>. ${LA_DEMO?"Mã có hiệu lực 10 phút.":"Mã có hiệu lực trong thời gian máy chủ cấu hình."} Không thấy thư thì xem mục Thư rác.</p>
    ${oNhap("a_ma","Mã xác nhận","text",'inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" class="otp"')}
    <button class="btn pri wide" data-act="a_xacnhan">${ic("check",20)}Xác nhận</button>
    <div class="alinks"><a href="#" data-act="a_guilai" data-loai="dang_ky">Gửi lại mã</a><a href="#" data-act="a_mode" data-m="dang-nhap">Quay lại đăng nhập</a></div>`;
  if(m==="quen") f=`<p class="sub">Nhập email đã đăng ký. Nếu email có tài khoản, bạn sẽ nhận được mã 6 số để đặt lại mật khẩu.</p>${oNhap("a_email","Email","email",`autocomplete="email" value="${em}"`)}
    <button class="btn pri wide" data-act="a_quen">${ic("send",20)}Gửi mã đặt lại</button><div class="alinks"><a href="#" data-act="a_mode" data-m="dang-nhap">Quay lại đăng nhập</a></div>`;
  if(m==="dat-lai") f=`<p class="sub">Nhập mã đã gửi tới <b>${em}</b> và mật khẩu mới.</p>${oNhap("a_ma","Mã đặt lại","text",'inputmode="numeric" autocomplete="one-time-code" maxlength="6" class="otp"')}
    <div class="grid g2" style="gap:10px">${oNhap("a_mk","Mật khẩu mới","password",'autocomplete="new-password"')}${oNhap("a_mk2","Nhập lại","password",'autocomplete="new-password"')}</div>
    <button class="btn pri wide" data-act="a_datlai">${ic("lock",20)}Đặt lại mật khẩu</button>
    <div class="alinks"><a href="#" data-act="a_guilai" data-loai="quen">Gửi lại mã</a><a href="#" data-act="a_mode" data-m="dang-nhap">Quay lại đăng nhập</a></div>`;
  return `<div class="login"><div class="teamlogo"><div><img src="__FULL__" alt="Logo đội FFAI"></div></div>
   <div class="hero"><h1>Sổ Sách AI ${qt?'<span class="demo-tag">Quản trị</span>':'<span class="demo-tag">Bản demo</span>'}</h1><p>${qt?"Trang dành riêng cho quản trị viên: quản lý tài khoản người dùng, cấu hình từng hộ kinh doanh, văn bản pháp lý và quy tắc phân loại.":"Trợ lý ghi sổ cho hộ kinh doanh và người bán online nhỏ. Gửi gì vào cũng được, trợ lý tự biến thành sổ sách."}</p></div>
   <div class="grid gauth"><div class="card authcard"><div class="row" style="margin-bottom:10px"><span class="chip">${ic(qt?"shield":m==="dang-ky"?"store":m==="xac-nhan"||m==="dat-lai"?"lock":"user",30)}</span><h3 style="margin:0">${tieuDe}</h3></div>${f}<div id="authmsg" role="alert" aria-live="polite"></div></div>
   <div>${hopThuHtml()}${qt?`<div class="card"><a href="./" class="btn" style="text-decoration:none">${ic("store",20)}Về trang người bán</a></div>`:`<div class="card"><p class="sub" style="font-size:.84rem;margin:0 0 8px">Bạn là quản trị viên?</p><a href="admin.html" class="btn" style="text-decoration:none">${ic("shield",20)}Mở trang quản trị</a></div>`}</div></div>
   <div class="foot" style="text-align:center">Sản phẩm dự thi của đội FFAI. ${LA_DEMO?"Chế độ demo: tài khoản và dữ liệu lưu trong trình duyệt này.":"Tài khoản và dữ liệu lưu trên máy chủ."}</div></div>`;
}
function bao(msg,kieu="bad"){ const el=document.getElementById("authmsg"); if(el) el.innerHTML=msg?`<div class="alert a-${kieu}" style="margin-top:12px">${ic(kieu==="ok"?"check":"warn",22)}<span>${msg}</span></div>`:""; }
const giaTri=id=>(document.getElementById(id)||{}).value||"";
async function chay(btn,fn){ if(BAN) return; BAN=true; const cu=btn.innerHTML; btn.disabled=true; btn.innerHTML='<span class="spin"></span>Đang xử lý…';
  try{ await fn(); }catch(e){ bao(esc(e.message||String(e))); if(e.code==="chua_xac_nhan"){ AV.email=chuanEmail(giaTri("a_email")); try{ await AUTH.guiLai(AV.email,"dang_ky"); }catch(_){} AV.mode="xac-nhan"; render(); bao("Tài khoản chưa xác nhận. Mình đã gửi mã mới tới email của bạn.","warn"); } }
  finally{ BAN=false; if(btn.isConnected){ btn.disabled=false; btn.innerHTML=cu; } } }
async function vaoHeThong(me,loiChao){ ME=me; await napPhien(); location.hash=APP==="admin"?"quan-tri":"tong-quan"; render(); if(loiChao) toast(loiChao); }
async function xuLyAuth(a,b){
  if(a.act==="a_mode"){ AV.email=chuanEmail(giaTri("a_email"))||AV.email; AV.mode=b.dataset.m; render(); return true; }
  if(a.act==="a_dangnhap"){ chay(b,async()=>{ const email=chuanEmail(giaTri("a_email")), mk=giaTri("a_mk"); AV.email=email;
      if(!emailHopLe(email)||!mk) throw new LoiTK("Nhập email và mật khẩu.");
      const me=await AUTH.dangNhap(email,mk); await vaoHeThong(me,"Chào "+(me.ten_ho||me.email)); }); return true; }
  if(a.act==="a_dangky"){ chay(b,async()=>{ const ten=giaTri("a_ten").trim(), email=chuanEmail(giaTri("a_email")), mk=giaTri("a_mk"), mk2=giaTri("a_mk2");
      if(!ten) throw new LoiTK("Nhập tên hộ kinh doanh."); if(!emailHopLe(email)) throw new LoiTK("Email chưa đúng định dạng.");
      const lm=kiemMk(mk); if(lm) throw new LoiTK(lm); if(mk!==mk2) throw new LoiTK("Hai mật khẩu chưa khớp.");
      if(!document.getElementById("a_dongy").checked) throw new LoiTK("Hãy tích ô xác nhận phía trên.");
      await AUTH.dangKy({email,mk,ten}); AV.email=email; AV.mode="xac-nhan"; CHO_GUI=Date.now(); render(); bao("Đã gửi mã xác nhận tới "+esc(email)+".","ok"); }); return true; }
  if(a.act==="a_xacnhan"){ chay(b,async()=>{ const ma=giaTri("a_ma").trim(); if(!/^\d{6}$/.test(ma)) throw new LoiTK("Mã gồm 6 chữ số.");
      const me=await AUTH.xacNhan(AV.email,ma); await vaoHeThong(me,"Đã xác nhận email. Chào mừng bạn!"); }); return true; }
  if(a.act==="a_guilai"){ chay(b,async()=>{ await AUTH.guiLai(AV.email,b.dataset.loai); render(); bao("Đã gửi mã mới tới "+esc(AV.email)+".","ok"); }); return true; }
  if(a.act==="a_quen"){ chay(b,async()=>{ const email=chuanEmail(giaTri("a_email")); if(!emailHopLe(email)) throw new LoiTK("Email chưa đúng định dạng.");
      await AUTH.quenMk(email); AV.email=email; AV.mode="dat-lai"; render(); bao("Nếu email này có tài khoản, mã đặt lại đã được gửi tới hộp thư.","ok"); }); return true; }
  if(a.act==="a_datlai"){ chay(b,async()=>{ const ma=giaTri("a_ma").trim(), mk=giaTri("a_mk"), mk2=giaTri("a_mk2");
      if(!/^\d{6}$/.test(ma)) throw new LoiTK("Mã gồm 6 chữ số."); const lm=kiemMk(mk); if(lm) throw new LoiTK(lm); if(mk!==mk2) throw new LoiTK("Hai mật khẩu chưa khớp.");
      await AUTH.datLaiMk(AV.email,ma,mk); AV.mode="dang-nhap"; render(); bao("Đã đặt mật khẩu mới. Hãy đăng nhập.","ok"); }); return true; }
  if(a.act==="doimk"){ chay(b,async()=>{ const cu=giaTri("mk_cu"), mk=giaTri("mk_moi"), mk2=giaTri("mk_moi2"); const lm=kiemMk(mk);
      try{ if(lm) throw new LoiTK(lm); if(mk!==mk2) throw new LoiTK("Hai mật khẩu mới chưa khớp."); await AUTH.doiMk(cu,mk); log("Đổi mật khẩu"); toast("Đã đổi mật khẩu"); render(); }
      catch(e){ toast(e.message); } }); return true; }
  return false; }
// ===== Phiên làm việc =====
function apDungCfg(){ const c={...CFG_MD,...(ME&&ME.cfg||{})}; NGUONG_TU_GHI=c.tu_ghi; MUC_CANH_BAO=c.canh_bao; THUE_SAN=THUE_NGANH[c.nganh]??.015; if(S&&S.cfg){ S.cfg.nguong=c.nguong; } }
async function napPhien(){ HT=await AUTH.taiHT()||moiHT(); HT.tk=HT.tk||JSON.parse(JSON.stringify(TK_MD)); HT.legal=HT.legal||[]; HT.log=HT.log||[];
  if(APP==="user"){ S=await AUTH.taiSo()||moi(); S.kn=S.kn||{}; S.dongbo=S.dongbo||[]; S.log=S.log||[]; S.cfg=S.cfg||{}; if(!S.cfg.ten) S.cfg.ten=ME.ten_ho||""; apDungCfg(); }
  else { S=moi(); await napAdmin(); } }
// ===== Quản trị tài khoản =====
let ADM={ds:[],so:{}}, TK_SEL="", TK_LOC="", TK_TT="";
async function napAdmin(){ ADM.ds=await AUTH.dsTaiKhoan(); ADM.so={}; for(const a of ADM.ds) if(a.role==="nguoi_ban"){ try{ ADM.so[a.id]=await AUTH.soLieuCua(a.id); }catch(e){} } }
function tomTatSo(s,cfg){ if(!s||!s.tx) return {n:0,dt:0,tl:0,cho:0,kn:0}; const nam=String(HOM_NAY.getFullYear());
  const dt=s.tx.filter(t=>t.tt==="da_ghi"&&t.loai==="ban_hang"&&t.ngay.startsWith(nam)).reduce((a,t)=>a+t.so_tien,0);
  return {n:s.tx.length,dt,tl:dt/(cfg.nguong||1),cho:s.tx.filter(t=>t.tt==="cho_duyet"||t.tt==="trung").length,kn:Object.values(s.kn||{}).filter(v=>v.on).length}; }
function tatCaTx(){ return ADM.ds.flatMap(a=>(ADM.so[a.id]&&ADM.so[a.id].tx)||[]); }
function tatCaLog(){ return [...HT.log,...ADM.ds.flatMap(a=>((ADM.so[a.id]&&ADM.so[a.id].log)||[]).map(l=>({...l,ai:l.ai||a.email})))].sort((x,y)=>(y.ts||0)-(x.ts||0)); }
const ngayGio=s=>s?new Date(s).toLocaleString("vi-VN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit",year:"numeric"}):"Chưa";
function pTaiKhoan(){
  const ds=ADM.ds, nb=ds.filter(a=>a.role==="nguoi_ban");
  const loc=ds.filter(a=>(!TK_LOC||bodau(a.email+" "+(a.ten_ho||"")).includes(bodau(TK_LOC)))&&(!TK_TT||a.trang_thai===TK_TT));
  let h=`<div><div class="ph"><span class="chip">${ic("user",30)}</span><h1>Tài khoản và hộ kinh doanh</h1></div><p class="sub">Quản lý tài khoản đăng ký, khóa hoặc mở khóa, và đặt cấu hình riêng cho từng hộ: ngành nghề, ngưỡng doanh thu, mức cảnh báo, nguồn dữ liệu được phép.</p></div>
  <div class="grid g4">${kpiCard("user","Tài khoản người bán",`${nb.length}`,`${ds.length-nb.length} quản trị viên`,null)}${kpiCard("check","Đang hoạt động",`${nb.filter(a=>a.trang_thai==="hoat_dong").length}`,"Đã xác nhận email",null)}
   ${kpiCard("clock","Chưa xác nhận",`${nb.filter(a=>a.trang_thai==="cho_xac_nhan").length}`,"Chưa nhập mã gửi qua mail",null)}${kpiCard("lock","Đã khóa",`${nb.filter(a=>a.trang_thai==="khoa").length}`,"Không đăng nhập được",null)}</div>
  <div class="card"><div class="row" style="align-items:flex-end"><div style="flex:1;min-width:200px"><label for="tkloc">Tìm theo email hoặc tên hộ</label><input id="tkloc" type="text" value="${esc(TK_LOC)}" placeholder="vd: lan, @gmail.com"></div>
   <div style="width:200px"><label for="tktt">Trạng thái</label><select id="tktt"><option value="">Tất cả</option>${Object.entries(TTK).map(([k,v])=>`<option value="${k}" ${TK_TT===k?"selected":""}>${v}</option>`).join("")}</select></div><button class="btn" data-act="tktai">${ic("cloud",20)}Tải lại</button></div>
   <div class="tblw" style="margin-top:12px"><table><thead><tr><th>Hộ kinh doanh</th><th>Vai trò</th><th>Trạng thái</th><th>Ngành</th><th class="n">Doanh thu năm</th><th class="n">% ngưỡng</th><th>Đăng nhập cuối</th><th></th></tr></thead><tbody>
   ${loc.map(a=>{ const t=tomTatSo(ADM.so[a.id],a.cfg); return `<tr class="${TK_SEL===a.id?"sel":""}"><td><b>${esc(a.ten_ho||"(chưa đặt tên)")}</b><div class="sub" style="font-size:.78rem">${esc(a.email)}</div></td><td>${a.role==="quan_tri"?pill("Quản trị","p-vio"):pill("Người bán","p-info")}</td><td>${pill(TTK[a.trang_thai]||a.trang_thai,TTK_P[a.trang_thai]||"p-mute")}</td><td>${a.role==="quan_tri"?"":esc(NGANH[a.cfg.nganh]||"")}</td><td class="n">${a.role==="quan_tri"?"":gon(t.dt)}</td><td class="n">${a.role==="quan_tri"?"":(t.tl*100).toFixed(1)+"%"}</td><td>${ngayGio(a.dang_nhap_cuoi)}</td><td><button class="btn sm ${TK_SEL===a.id?"pri":""}" data-tksel="${a.id}">Quản lý</button></td></tr>`; }).join("")||'<tr><td colspan="8" class="sub">Không có tài khoản phù hợp.</td></tr>'}</tbody></table></div></div>`;
  if(TK_SEL){ const a=ds.find(x=>x.id===TK_SEL); if(a) h+=tkChiTiet(a); }
  return h+foot; }
function tkChiTiet(a){ const c=a.cfg, t=tomTatSo(ADM.so[a.id],c), toi=a.id===ME.id, ng=[...NH,...SAN];
  return `<div class="card knbox" id="tkbox"><div class="row" style="justify-content:space-between"><div class="row" style="flex-wrap:nowrap"><span class="chip">${ic(a.role==="quan_tri"?"shield":"store",30)}</span><div><b>${esc(a.ten_ho||a.email)}</b><div class="sub" style="font-size:.82rem">${esc(a.email)} · tạo ${ngayGio(a.tao_luc)}${toi?" · tài khoản của bạn":""}</div></div></div><button class="btn sm" data-tksel="">Đóng</button></div>
   ${a.role==="nguoi_ban"?`<div class="grid g4" style="margin:14px 0">${[["Giao dịch",t.n],["Doanh thu năm",gon(t.dt)],["So với ngưỡng",(t.tl*100).toFixed(1)+"%"],["Chờ duyệt / nguồn kết nối",t.cho+" / "+t.kn]].map(([l,v])=>`<div class="mini"><div class="l">${l}</div><b>${v}</b></div>`).join("")}</div>`:""}
   <div class="grid g2"><div class="fld"><label for="c_ten">Tên hộ kinh doanh</label><input id="c_ten" type="text" value="${esc(a.ten_ho||"")}"></div>
    <div class="fld"><label for="c_tt">Trạng thái tài khoản</label><select id="c_tt" ${toi?"disabled":""}>${Object.entries(TTK).map(([k,v])=>`<option value="${k}" ${a.trang_thai===k?"selected":""}>${v}</option>`).join("")}</select></div>
    <div class="fld"><label for="c_role">Vai trò</label><select id="c_role" ${toi?"disabled":""}><option value="nguoi_ban" ${a.role==="nguoi_ban"?"selected":""}>Người bán</option><option value="quan_tri" ${a.role==="quan_tri"?"selected":""}>Quản trị viên</option></select></div>
    ${a.role==="nguoi_ban"?`<div class="fld"><label for="c_nganh">Ngành nghề (quyết định mức thuế sàn khấu trừ để ước tính)</label><select id="c_nganh">${Object.entries(NGANH).map(([k,v])=>`<option value="${k}" ${c.nganh===k?"selected":""}>${v} · ${(THUE_NGANH[k]*100).toFixed(1).replace(".",",")}%</option>`).join("")}</select></div>
    <div class="fld"><label for="c_nguong">Ngưỡng doanh thu năm (đồng)</label><input id="c_nguong" type="number" min="1" step="100000000" value="${c.nguong}"></div>
    <div class="fld"><label for="c_cb">Cảnh báo sớm khi đạt (% ngưỡng)</label><input id="c_cb" type="number" min="50" max="99" step="5" value="${Math.round(c.canh_bao*100)}"></div>
    <div class="fld"><label for="c_tg">Tự ghi sổ khi độ tin cậy từ (%)</label><input id="c_tg" type="number" min="50" max="99" step="5" value="${Math.round(c.tu_ghi*100)}"></div>
    <div class="fld" style="grid-column:1/-1"><label>Ngân hàng và sàn được phép kết nối</label><div class="chkgrid">${ng.map(x=>`<label class="chk"><input type="checkbox" class="c_ng" value="${x[0]}" ${!c.nguon||c.nguon.includes(x[0])?"checked":""}> ${esc(x[1])}</label>`).join("")}</div></div>`:""}
    <div class="fld" style="grid-column:1/-1"><label for="c_note">Ghi chú nội bộ</label><textarea id="c_note" rows="2" placeholder="vd: hộ mới, cần hỗ trợ nạp sao kê">${esc(a.ghi_chu||"")}</textarea></div></div>
   <div class="row" style="margin-top:12px"><button class="btn pri" data-act="tkluu" data-id="${a.id}">${ic("check",20)}Lưu thay đổi</button>${LA_DEMO&&a.trang_thai==="cho_xac_nhan"?`<button class="btn" data-act="tkxn" data-id="${a.id}">Xác nhận thủ công</button>`:""}</div>
   ${toi?'<p class="sub" style="font-size:.8rem">Bạn không thể tự khóa hoặc tự bỏ quyền quản trị của chính mình.</p>':""}</div>`; }
async function xuLyAdmin(a,b){
  if(a.tksel!==undefined){ TK_SEL=a.tksel; render(); if(TK_SEL) setTimeout(()=>document.getElementById("tkbox")?.scrollIntoView({behavior:"smooth",block:"start"}),60); return true; }
  if(a.act==="tktai"){ chay(b,async()=>{ await napAdmin(); render(); toast("Đã tải lại danh sách"); }); return true; }
  if(a.act==="tkxn"){ chay(b,async()=>{ await AUTH.capNhatTK(a.id,{xac_nhan:true,trang_thai:"hoat_dong"}); logHT("Xác nhận thủ công",{tk:a.id}); await napAdmin(); render(); toast("Đã xác nhận tài khoản"); }); return true; }
  if(a.act==="tkluu"){ chay(b,async()=>{ const tk=ADM.ds.find(x=>x.id===a.id), toi=a.id===ME.id; const p={ten_ho:giaTri("c_ten").trim(),ghi_chu:giaTri("c_note").trim()};
      if(!toi){ p.trang_thai=giaTri("c_tt"); p.role=giaTri("c_role"); }
      if(tk.role==="nguoi_ban"){ const ngs=[...document.querySelectorAll(".c_ng")], chon=ngs.filter(x=>x.checked).map(x=>x.value);
        const nguong=Math.round(+giaTri("c_nguong")), cb=+giaTri("c_cb"), tg=+giaTri("c_tg");
        if(!(nguong>0)) throw new LoiTK("Ngưỡng phải lớn hơn 0."); if(!(cb>=50&&cb<=99)||!(tg>=50&&tg<=99)) throw new LoiTK("Các tỷ lệ phải nằm trong khoảng 50–99%.");
        p.cfg={nganh:giaTri("c_nganh"),nguong,canh_bao:cb/100,tu_ghi:tg/100,nguon:chon.length===ngs.length?null:chon}; }
      await AUTH.capNhatTK(a.id,p); logHT("Cập nhật tài khoản",{email:tk.email,...(p.trang_thai&&p.trang_thai!==tk.trang_thai?{trang_thai:p.trang_thai}:{}),...(p.cfg?{nguong:p.cfg.nguong,nganh:p.cfg.nganh}:{})});
      await napAdmin(); render(); toast("Đã lưu. Người bán thấy thay đổi ở lần mở tiếp theo."); }); return true; }
  return false; }
function logHT(hd,ct){ HT.log.unshift({t:new Date().toLocaleString("vi-VN"),ts:Date.now(),vt:"quan_tri",ai:ME&&ME.email,hd,ct:ct?JSON.stringify(ct):""}); HT.log=HT.log.slice(0,400); AUTH.luuHT(HT).catch(e=>toast(e.message)); }
