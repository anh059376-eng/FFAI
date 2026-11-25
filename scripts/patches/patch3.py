p='/tmp/claude-0/web/demo_tpl.html'
s=open(p,encoding='utf-8').read()
def R(a,b,n=1):
    global s
    if a not in s: raise SystemExit("MISSING: "+a[:100])
    s=s.replace(a,b,n)
# ---------- 1. Hoàn tiền / trả hàng ----------
R('const TT = {','''const LA_HOAN = v => /(^|[^a-z])(hoan tien|hoan lai|tra hang|huy don|khach tra|refund|return)([^a-z]|$)/.test(bodau(v));
function loaiPill(t){ return t.loai==="ban_hang"&&t.so_tien<0?pill("Hoàn tiền / trả hàng","p-bad"):pill(LOAI[t.loai],LOAI_P[t.loai]); }
const TT = {''')
s=s.replace('pill(LOAI[t.loai],LOAI_P[t.loai])','loaiPill(t)')
R('''    const [loai,tc]=phanLoai(dong);
    const ng=/tiền mặt|tien mat|\\btm\\b/i.test(dong)?"tien_mat":nguon;
    kq.push({ngay:docNgay(dong,md),so_tien:x,loai,nguon:ng,mo_ta:dong.slice(0,200),tc,phi:0,thue:0});''',
'''    let [loai,tc]=phanLoai(dong); let st=x;
    if(LA_HOAN(dong)){ loai="ban_hang"; tc=.9; st=-x; }
    const ng=/tiền mặt|tien mat|\\btm\\b/i.test(dong)?"tien_mat":nguon;
    kq.push({ngay:docNgay(dong,md),so_tien:st,loai,nguon:ng,mo_ta:dong.slice(0,200),tc,phi:0,thue:0});''')
# bank simulation: sometimes a refund
R('''    if(rnd()<.7) ds.push({ngay:d,so_tien:Math.round(200+rnd()*600)*1000,nguon:"sao_ke",mo_ta:`${s[1]} · Chi: nhap hang xuong may`,phi:0,thue:0});''',
'''    if(rnd()<.7) ds.push({ngay:d,so_tien:Math.round(200+rnd()*600)*1000,nguon:"sao_ke",mo_ta:`${s[1]} · Chi: nhap hang xuong may`,phi:0,thue:0});
    if(rnd()<.45){ const x=Math.round(150+rnd()*300)*1000; ds.push({ngay:d,so_tien:-x,nguon:"sao_ke",mo_ta:`${s[1]} · Chi: hoan tien khach tra hang ${TEN[Math.floor(rnd()*TEN.length)]}`,phi:0,thue:0,loai:"ban_hang",tc:.9}); }''')
R('''      ds.push({ngay:d,so_tien:x,nguon:"san",san:k,mo_ta:`${s[1]} · Đơn ${ma} hoàn thành`,''','''      if(i===0&&rnd()<.5){ ds.push({ngay:d,so_tien:-x,nguon:"san",san:k,mo_ta:`${s[1]} · Đơn ${ma} khách trả hàng, hoàn tiền`,phi:0,thue:0,loai:"ban_hang",tc:.95,ma:k+":R"+ma}); continue; }
      ds.push({ngay:d,so_tien:x,nguon:"san",san:k,mo_ta:`${s[1]} · Đơn ${ma} hoàn thành`,''')
R('''  ds=ds.map(g=>{ if(g.loai) return g;''','''  ds=ds.map(g=>{ if(g.loai) return g; if(LA_HOAN(g.mo_ta)) return {...g,loai:"ban_hang",so_tien:-Math.abs(g.so_tien),tc:.9};''')
# CSV: refunds
R('''    if(s[3]==="san"){ g.san=k; g.loai="ban_hang"; g.tc=.95; if(!g.thue) g.thue=Math.round(x*THUE_SAN); }''',
'''    if(s[3]==="san"){ g.san=k; g.loai="ban_hang"; g.tc=.95; if(chi||LA_HOAN(mo)){ g.so_tien=-x; g.phi=-Math.abs(g.phi); g.thue=-Math.abs(g.thue); } else if(!g.thue) g.thue=Math.round(x*THUE_SAN); }
    else if(LA_HOAN(mo)){ g.loai="ban_hang"; g.so_tien=-x; g.tc=.9; }''')
# ---------- 2. Người chuyển quen ----------
R('function ghiNhanKN(ds){ const out=[];','''function tenNguoi(mo){ const t=String(mo).split(" · ").pop().replace(/^(MOMO|CK|IBFT|FT\\w*)\\s+/,"");
  const m=t.match(/^([A-Z][A-Z]+(?: [A-Z]+){1,3})(?= [a-z0-9]|$)/); return m&&!/SHOPEE|TIKTOK|LAZADA/.test(m[1])?m[1]:null; }
function nhoNguoi(t,loai){ if(!["sao_ke"].includes(t.nguon)||t.so_tien<0) return ""; const n=tenNguoi(t.mo_ta); if(!n||loai==="khac") return "";
  S.quen=S.quen||{}; if(S.quen[n]===loai) return ""; S.quen[n]=loai; log("Nhớ người chuyển",{ten:n,loai}); return ` Lần sau tiền từ ${n} sẽ tự ghi là ${LOAI[loai]}.`; }
function ghiNhanKN(ds){ const out=[];''')
R('''    if(g.ma && S.tx.some(t=>t.ma===g.ma)) continue; out.push(...ghiNhan([g])); }''','''    if(g.ma && S.tx.some(t=>t.ma===g.ma)) continue;
    const n=g.nguon==="sao_ke"&&g.so_tien>0&&tenNguoi(g.mo_ta); if(n&&S.quen&&S.quen[n]){ g.loai=S.quen[n]; g.tc=.9; g.quen=n; }
    out.push(...ghiNhan([g])); }''')
R('''    log("Duyệt giao dịch",{id:t.id,ket_qua:tt,sua:!!(loai&&loai!==cu)});''','''    log("Duyệt giao dịch",{id:t.id,ket_qua:tt,sua:!!(loai&&loai!==cu)}); const nho=tt==="da_ghi"?nhoNguoi(t,t.loai):""; if(nho) setTimeout(()=>toast(nho.trim()),50);''')
R('''Object.assign(t,{tt:"da_ghi",loai:lo,so_tien:st,ngay:ng,tc:1}); luu(); toast("Đã ghi sổ"); render(); }''','''Object.assign(t,{tt:"da_ghi",loai:lo,so_tien:t.so_tien<0?-st:st,ngay:ng,tc:1}); const nho=nhoNguoi(t,lo); luu(); toast("Đã ghi sổ."+nho); render(); }''')
R('const st=Math.max(0,Math.round(+document.getElementById("st"+t.id).value||0))','const st=Math.abs(Math.round(+document.getElementById("st"+t.id).value||0))')
R('''  h+=doiSoatSan();''','''  h+=doiSoatSan();
  const quen=Object.entries(S.quen||{});
  if(quen.length) h+=`<div class="card"><h3>${ic("user",24)}Người chuyển quen</h3><p class="sub" style="font-size:.84rem">Trợ lý nhớ lựa chọn của bạn ở Chờ duyệt. Tiền từ những người này sẽ tự ghi theo loại đã chọn.</p>${quen.map(([n,l])=>`<div class="tx"><span><b>${esc(n)}</b> ${pill(LOAI[l],LOAI_P[l])}</span><button class="btn sm" data-quenxoa="${esc(n)}">Quên</button></div>`).join("")}</div>`;''')
# ---------- 4. Xin quyền ----------
R('''`<button class="btn pri" data-knbat="${k}">${ic("lock",20)}Cho phép đọc giao dịch (giả lập)</button>`}</div>`''',
'''`<div class="consent"><b>${esc(s[1])} sẽ cho Sổ Sách AI:</b><ul><li class="ok">Đọc ${s[3]==="nh"?"lịch sử giao dịch: ngày, số tiền, nội dung, mã":"đơn hàng, phí, thuế khấu trừ, tiền chuyển về"}</li><li class="no">Không chuyển tiền, không sửa${s[3]==="nh"?", không xem số dư các tài khoản khác":" đơn hàng hay giá"}</li><li class="no">Không lưu mật khẩu hay mã OTP của bạn</li><li class="ok">Ngắt kết nối bất cứ lúc nào bằng một nút, mọi lần đọc ghi vào Nhật ký</li></ul>
      <label style="display:flex;gap:8px;align-items:center;color:var(--fg);margin-top:8px"><input type="checkbox" id="dongy"> Tôi đồng ý cấp quyền chỉ đọc</label></div><button class="btn pri" data-knbat="${k}" style="margin-top:10px">${ic("lock",20)}Cho phép đọc (giả lập)</button>`}</div>${v.on&&v.capLuc?`<p class="sub" style="font-size:.8rem;margin-top:8px">Quyền: chỉ đọc · cấp lúc ${esc(v.capLuc)}</p>`:""}`''')
R('''  else if(a.knbat){ const k=a.knbat;''','''  else if(a.knbat){ const k=a.knbat; const dy=document.getElementById("dongy"); if(dy&&!dy.checked){ toast("Hãy tích ô đồng ý trước khi cấp quyền"); dy.closest(".consent").classList.add("nhac"); return; } S.kn[k].capLuc=nowStr();''')
# lastTs
s=s.replace('kn.last=nowStr();','kn.last=nowStr(); kn.lastTs=Date.now();')
R('Object.assign(S.kn[k],{on:true,cach:"sms",last:nowStr(),','Object.assign(S.kn[k],{on:true,cach:"sms",last:nowStr(),lastTs:Date.now(),')
R('''  else if(a.xoavb){''','''  else if(a.quenxoa){ delete S.quen[a.quenxoa]; log("Quên người chuyển",{ten:a.quenxoa}); luu(); render(); }
  else if(a.act==="xuat"){ xuatSo(); }
  else if(a.act==="saoluu"){ taiFile(`so-sach-ai-sao-luu-${iso(HOM_NAY)}.json`,JSON.stringify({ban:"sosach-v1",luc:new Date().toISOString(),S},null,1),"application/json"); }
  else if(a.act==="menu"){ document.body.classList.toggle("sheet"); }
  else if(a.xoavb){''')
R('''  if(e.target.id==="fl"){''','''  if(e.target.id==="khoiphuc"){ const f=e.target.files[0]; if(!f) return; const r=new FileReader(); r.onload=()=>{ try{ const d=JSON.parse(String(r.result)); if(d.ban!=="sosach-v1"||!d.S||!Array.isArray(d.S.tx)) throw 0; const role=S.role; S=d.S; S.role=role; S.kn=S.kn||{}; S.dongbo=S.dongbo||[]; log("Khôi phục dữ liệu",{so_gd:S.tx.length}); luu(); render(); toast(`Đã khôi phục ${S.tx.length} giao dịch`); }catch(err){ toast("File không đúng định dạng sao lưu của Sổ Sách AI"); } }; r.readAsText(f); }
  if(e.target.id==="fl"){''')
# ---------- 3. Xuất & sao lưu ----------
R('let KN_SEL="";','''let DL=null; try{ (window.claude&&claude.use?claude.use("downloads"):Promise.resolve(null)).then(d=>{ DL=d; if(d) document.body.classList.add("cotai"); }).catch(()=>{}); }catch(e){}
async function taiFile(ten,noidung,mime){ if(!DL){ toast("Trình xem này không cho tải file. Mở bản demo trên claude.ai để tải."); return; }
  try{ await DL.save({filename:ten,data:new Blob([noidung],{type:mime})}); toast("Đã lưu "+ten); }catch(e){ toast(e&&e.code==="declined"?"Bạn đã hủy lưu file":"Không lưu được file ("+(e&&e.code||"lỗi")+")"); } }
const csvO=v=>{ v=String(v??""); return /[",;\\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v; };
function xuatSo(){ const {ky,ten,ban,nhap}=kySo(); const L=[];
  if(TAB_SO==="cp"){ L.push(["SỔ CHI PHÍ"],["Kỳ",ten],[],["Ngày tháng","Diễn giải","Số tiền"]); nhap.forEach(t=>L.push([vn(t.ngay),t.mo_ta,t.so_tien])); L.push(["","Tổng cộng",nhap.reduce((a,t)=>a+t.so_tien,0)]); }
  else if(TAB_SO==="th"){ L.push(["TỔNG HỢP THEO THÁNG"],[],["Kỳ","Doanh thu","Qua sàn","Phí sàn","Thuế sàn","Chi phí","Lãi gộp"]); theoThang(ky).forEach(r=>L.push([r.k,r.dt,r.san,r.phi,r.thue,r.cp,r.lai])); }
  else if(TAB_SO==="dx"){ L.push(["CHI TIẾT ĐỐI SOÁT"],["Kỳ",ten],[],["Mã","Ngày","Diễn giải","Doanh thu","Nguồn","Phí sàn","Thuế sàn","Thực nhận"]); ban.forEach(t=>L.push(["GD"+String(t.id).padStart(5,"0"),vn(t.ngay),t.mo_ta,t.so_tien,NGUON[t.nguon],t.phi,t.thue,t.so_tien-t.phi-t.thue])); }
  else { L.push(["HỘ, CÁ NHÂN KINH DOANH:",S.cfg.ten||""],["Địa chỉ:",""],["Mã số thuế:",""],["Mẫu số S1a-HKD (bố cục theo nguồn thứ cấp, cần đối chiếu bản công báo)"],["SỔ DOANH THU BÁN HÀNG HÓA, DỊCH VỤ"],["Kỳ kê khai:",ten],[],["Ngày tháng (A)","Diễn giải (B)","Số tiền (1)"]); ban.forEach(t=>L.push([vn(t.ngay),t.so_tien<0?"Giảm trừ: "+t.mo_ta:t.mo_ta,t.so_tien])); L.push(["","Tổng cộng",ban.reduce((a,t)=>a+t.so_tien,0)]); }
  taiFile(`so-${TAB_SO}-${ten.replace(/\\s+/g,"-").toLowerCase()}-${HOM_NAY.getFullYear()}.csv`,"\\uFEFF"+L.map(r=>r.map(csvO).join(",")).join("\\r\\n"),"text/csv"); log("Xuất sổ",{so:TAB_SO,ky:ten}); }
let KN_SEL="";''')
# refactor pSoSach period calc into kySo()
R('''function pSoSach(){
  const nam=String(HOM_NAY.getFullYear()); let tu=nam+"-01-01", den=nam+"-12-31", ten="Cả năm";''','''function kySo(){
  const nam=String(HOM_NAY.getFullYear()); let tu=nam+"-01-01", den=nam+"-12-31", ten="Cả năm";
  if(KY.startsWith("q")){ const q=+KY[1]; tu=`${nam}-${String(3*q-2).padStart(2,"0")}-01`; den=`${nam}-${String(3*q).padStart(2,"0")}-31`; ten="Quý "+q; }
  if(KY.startsWith("t")){ const m=+KY.slice(1); tu=`${nam}-${String(m).padStart(2,"0")}-01`; den=`${nam}-${String(m).padStart(2,"0")}-31`; ten="Tháng "+m; }
  const ky=S.tx.filter(t=>t.tt==="da_ghi"&&t.ngay>=tu&&t.ngay<=den).sort((a,b)=>a.ngay.localeCompare(b.ngay)||a.id-b.id);
  return {nam,ten,ky,ban:ky.filter(t=>t.loai==="ban_hang"),nhap:ky.filter(t=>t.loai==="nhap_hang")}; }
function pSoSach(){
  const nam=String(HOM_NAY.getFullYear()); let tu=nam+"-01-01", den=nam+"-12-31", ten="Cả năm";''')
R('''<select id="ky">${opts.map(([k,v])=>`<option value="${k}" ${k===KY?"selected":""}>${v}</option>`).join("")}</select></div></div>''',
'''<select id="ky">${opts.map(([k,v])=>`<option value="${k}" ${k===KY?"selected":""}>${v}</option>`).join("")}</select></div><button class="btn pri chicotai" data-act="xuat" style="align-self:flex-end">${ic("doc",20)}Xuất Excel (CSV) bảng đang xem</button></div>''')
R('''Bản đầy đủ xuất được file Excel.</p>''','''Dòng số âm là hoàn tiền, trả hàng (giảm trừ doanh thu).</p>''')
R('''  <div class="card"><b>Đặt lại demo</b>''','''  <div class="card"><b>Sao lưu và khôi phục</b><p class="sub" style="font-size:.88rem">Dữ liệu bản demo chỉ nằm trong trình duyệt này. Tải file sao lưu để mang sang máy khác hoặc phòng khi xóa dữ liệu trình duyệt. Bản đầy đủ sẽ lưu trên máy chủ theo tài khoản.</p><div class="row"><button class="btn pri chicotai" data-act="saoluu">${ic("cloud",20)}Tải file sao lưu</button><label class="btn" style="margin:0;cursor:pointer">${ic("plus",20)}Khôi phục từ file<input type="file" id="khoiphuc" accept=".json,application/json" hidden></label></div></div>
  <div class="card"><b>Đặt lại demo</b>''')
# ---------- 5. Hỏi đáp có nguồn ----------
R('let CAU="";','''const NGUON_LV="https://luatvietnam.vn/thue-phi-le-phi/ho-ca-nhan-kinh-doanh-online-bi-khau-tru-thue-bao-nhieu-565-102490-article.html", NGUON_VE="https://vneconomy.vn/san-da-nop-thue-thay-ho-kinh-doanh-online-co-can-ke-khai-va-phat-hanh-hoa-don.htm";
const FAQ=[
 {q:"Bán trên sàn có bị trừ thuế không?",k:"san tru thue khau tru nop thay shopee tiktok lazada",a:`Có. Từ 01/7/2025, sàn thương mại điện tử và nền tảng số có chức năng thanh toán sẽ khấu trừ và nộp thay thuế GTGT, TNCN cho hộ, cá nhân bán hàng trên sàn (Nghị định 117/2025/NĐ-CP).`,n:[["LuatVietnam",NGUON_LV]]},
 {q:"Sàn khấu trừ bao nhiêu phần trăm?",k:"bao nhieu phan tram ty le muc thue san khau tru",a:`Với cá nhân cư trú, tính trên doanh thu từng giao dịch: hàng hóa 1% GTGT và 0,5% TNCN; dịch vụ 5% và 2%; vận tải, dịch vụ gắn với hàng hóa 3% và 1,5%. Nếu sàn không xác định được là hàng hóa hay dịch vụ thì áp mức cao nhất.`,n:[["LuatVietnam",NGUON_LV]]},
 {q:"Sàn đã trừ thuế rồi, tôi còn phải khai không?",k:"con phai khai ke khai lai hoa don san da tru",a:`Theo ý kiến chuyên gia thuế tại hội thảo (VnEconomy, 27/8/2025): không phải kê khai lại khoản thuế sàn đã khấu trừ; hóa đơn do sàn phát hành thay, người bán không phát hành trùng. Khoản bán ngoài sàn (Facebook, Zalo, tiền mặt) không có ai khấu trừ thay, nên vẫn là phần người bán tự lo; hãy hỏi cơ quan thuế cách khai cụ thể.`,n:[["VnEconomy",NGUON_VE],["LuatVietnam",NGUON_LV]]},
 {q:"Sổ Sách AI xử lý thuế sàn thế nào?",k:"so sach ai xu ly thue san doi soat tien san ve",a:`Thuế sàn khấu trừ được ghi ở cột riêng trong sổ và bảng đối soát. Tiền sàn chuyển về ngân hàng được nhận diện và không cộng lại vào doanh thu. Khi báo cáo sàn không có cột thuế, bản demo ước 1,5% (mức hàng hóa).`,n:[]}];
function faqHtml(f,mo){ return `<details class="faq" ${mo?"open":""}><summary>${esc(f.q)}</summary><p>${f.a}</p>${f.n.length?`<p class="sub" style="font-size:.8rem">Nguồn: ${f.n.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(", ")}. Đây là tóm tắt từ nguồn thứ cấp, cần đối chiếu văn bản gốc.</p>`:""}</details>`; }
let CAU="";''')
R('''  if(CAU){ const q=tachTu(CAU);''','''  let faqHit=null; if(CAU){ const qb=new Set(bodau(CAU).split(/[^a-z0-9]+/).filter(w=>w.length>1)); let best=0; FAQ.forEach(f=>{ const n=f.k.split(" ").filter(w=>qb.has(w)).length; if(n>best&&n>=2){best=n;faqHit=f;} }); }
  if(faqHit) h+=`<div class="card"><p class="sub" style="margin-top:0">Câu trả lời có sẵn (tóm tắt có nguồn):</p>${faqHtml(faqHit,true)}</div>`;
  h+=`<div class="card"><h3>${ic("law",24)}Câu hỏi thường gặp về thuế sàn</h3>${FAQ.filter(f=>f!==faqHit).map(f=>faqHtml(f,false)).join("")}</div>`;
  if(CAU){ const q=tachTu(CAU);''')
R('''  if(!doan.length) h+=`<div class="alert a-warn">${ic("doc",26)}<span>Chưa có văn bản quy định nào.''','''  if(!doan.length) h+=`<div class="alert a-warn">${ic("doc",26)}<span>Chưa có văn bản gốc để tra cứu nguyên văn. Phần câu hỏi thường gặp bên dưới dùng tóm tắt có nguồn.''')
# ---------- 7. Cảnh báo dữ liệu cũ ----------
R('''  if(tq.muc==="da_vuot") h+=''','''  const kns=Object.entries(S.kn||{}).filter(([k,v])=>v.on), cu=kns.filter(([k,v])=>!v.lastTs||Date.now()-v.lastTs>3*864e5);
  if(!kns.length) h+=`<div class="alert a-warn">${ic("bank",26)}<span><b>Số liệu chỉ gồm những gì bạn tự nhập.</b> Chưa kết nối ngân hàng hay sàn nào, nên các khoản chưa nhập sẽ không có ở đây. <a href="#ket-noi">Kết nối ngân hàng & sàn</a></span></div>`;
  else if(cu.length) h+=`<div class="alert a-warn">${ic("clock",26)}<span><b>Có nguồn lâu chưa cập nhật:</b> ${cu.map(([k])=>esc(knSrc(k)[1])).join(", ")} (quá 3 ngày). Con số bên dưới có thể thiếu. <a href="#ket-noi">Cập nhật ngay</a></span></div>`;
  if(tq.muc==="da_vuot") h+=''')
# ---------- 6. Tab bar điện thoại ----------
R('''<main><div class="wrap">${RENDER[cur]()}</div></main></div>`;''','''<main><div class="wrap">${RENDER[cur]()}</div></main>${tabbar(pages,cur)}</div>`; document.body.classList.remove("sheet");''')
R('let LASTPAGE="";','''function tabbar(pages,cur){ const chinh=S.role==="quan_tri"?["quan-tri","van-ban","quy-tac","nhat-ky"]:["tong-quan","tro-ly","cho-duyet","ket-noi"];
  const ten={"tong-quan":"Tổng quan","tro-ly":"Trợ lý","cho-duyet":"Duyệt","ket-noi":"Ngân hàng","quan-tri":"Bảng","van-ban":"Văn bản","quy-tac":"Quy tắc","nhat-ky":"Nhật ký"};
  const khac=pages.filter(p=>!chinh.includes(p[0]));
  return `<nav class="tabbar" aria-label="Điều hướng chính">${chinh.map(k=>{ const p=pages.find(x=>x[0]===k); return `<a href="#${k}" ${k===cur?'aria-current="page"':""}>${ic(p[1],26)}<span>${ten[k]}</span>${k==="cho-duyet"&&cho().length?`<i class="cnt">${cho().length}</i>`:""}</a>`; }).join("")}
   <button data-act="menu" class="${khac.some(p=>p[0]===cur)?"on":""}" aria-label="Thêm mục">${ic("sliders",26)}<span>Thêm</span></button></nav>
   <div class="sheetbox" role="dialog" aria-label="Các mục khác"><div class="sheetin">${khac.map(p=>`<a href="#${p[0]}" ${p[0]===cur?'aria-current="page"':""}>${ic(p[1],28)}<span>${p[2]}</span></a>`).join("")}<button class="sidebtn" data-act="logout">${ic("out",20,"inl")}Đăng xuất</button></div></div>`; }
let LASTPAGE="";''')
R('''@media (prefers-reduced-motion:reduce){*{transition:none!important}}
.mono{''','''@media (prefers-reduced-motion:reduce){*{transition:none!important}}
.tabbar,.sheetbox{display:none}
.chicotai{display:none!important}body.cotai .chicotai{display:inline-flex!important}
.consent{margin-top:12px;padding:12px 14px;border-radius:16px;background:var(--glass-hi);border:1px solid var(--line);font-size:.86rem;transition:box-shadow .3s}
.consent.nhac{box-shadow:0 0 0 3px color-mix(in srgb,var(--c2) 60%,transparent);animation:wiggle .5s}
.consent ul{list-style:none;padding:0;margin:6px 0 0}.consent li{padding:3px 0 3px 22px;position:relative}
.consent li::before{position:absolute;left:0;top:3px;font-weight:800}.consent li.ok::before{content:"✓";color:#3FA877}.consent li.no::before{content:"✕";color:#D9667A}
details.faq{border-bottom:1px solid var(--hair);padding:8px 0}details.faq summary{font-weight:600;cursor:pointer}details.faq p{margin:.5em 0 0}
@media (max-width:900px){
  aside nav,aside .sidebtn{display:none}
  aside{justify-content:space-between}
  main{padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))}
  .tabbar{display:grid;grid-template-columns:repeat(5,1fr);position:fixed;left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:20;padding:6px;border-radius:26px;background:var(--glass);-webkit-backdrop-filter:blur(22px) saturate(1.5);backdrop-filter:blur(22px) saturate(1.5);border:1px solid var(--line);box-shadow:0 18px 40px -16px rgba(76,60,140,.45)}
  .tabbar a,.tabbar button{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:18px;color:var(--muted);font-size:.68rem;font-weight:600;text-decoration:none;background:none;border:0}
  .tabbar [aria-current="page"],.tabbar button.on{background:var(--glass-hi);color:var(--brand)}
  .tabbar [aria-current="page"] .ic3{transform:translateY(-2px) scale(1.08)}
  .tabbar .cnt{position:absolute;top:2px;right:calc(50% - 22px);font-style:normal;background:#F3946D;color:#fff;border-radius:9px;font-size:.62rem;padding:1px 5px}
  .sheetbox{display:block;position:fixed;inset:0;z-index:19;background:rgba(20,16,40,.25);opacity:0;pointer-events:none;transition:opacity .3s}
  .sheetin{position:absolute;left:12px;right:12px;bottom:calc(92px + env(safe-area-inset-bottom,0px));padding:12px;border-radius:24px;background:var(--glass-hi);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);border:1px solid var(--line);display:grid;grid-template-columns:repeat(3,1fr);gap:6px;transform:translateY(20px);transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
  .sheetin a{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 4px;border-radius:16px;color:var(--fg);font-size:.75rem;text-align:center;text-decoration:none}
  .sheetin a[aria-current="page"]{background:var(--glass)}
  .sheetin .sidebtn{grid-column:1/-1;margin-top:4px}
  body.sheet .sheetbox{opacity:1;pointer-events:auto}body.sheet .sheetin{transform:none}
}
.mono{''')
R('function ic3(n){','function ic3(n){',1)
open(p,'w',encoding='utf-8').write(s); print("ok")
