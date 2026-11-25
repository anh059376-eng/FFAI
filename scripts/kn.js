// ===== Kết nối ngân hàng & sàn =====
const NH=[ // ngân hàng: mã, tên, màu, cách tự động khả dụng (theo tài liệu SePay/Casso, cần kiểm tra lại khi triển khai)
 ["vcb","Vietcombank","#2E8B57"],["tcb","Techcombank","#E2483D"],["mb","MB Bank","#3557C8"],["bidv","BIDV","#1F6F8B"],
 ["ctg","VietinBank","#2F5FA7"],["acb","ACB","#2B67C9"],["tpb","TPBank","#7A3FB8"],["vpb","VPBank","#1D9B6C"]];
const SAN=[["shopee","Shopee","#EE6A3C",.12],["tiktok","TikTok Shop","#1B1B2F",.1],["lazada","Lazada","#3B3FC4",.11]];
const CACH_NH={api:"Tự động qua dịch vụ đọc biến động số dư (kiểu Casso, SePay)",file:"Tải file sao kê (CSV)",sms:"Dán tin nhắn biến động số dư"};
const CACH_SAN={api:"Kết nối Open Platform của sàn (cần sàn duyệt ứng dụng)",file:"Tải báo cáo đơn hàng / thu nhập (CSV)"};
const THUE_SAN=.015; // hàng hóa: 1% GTGT + 0,5% TNCN khấu trừ tại nguồn (NĐ 117/2025/NĐ-CP, theo tổng hợp thứ cấp, cần đối chiếu)
const bodau=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();
const knSrc=k=>[...NH.map(x=>[...x,"nh"]),...SAN.map(x=>[x[0],x[1],x[2],"san"])].find(x=>x[0]===k);
const MONO={vcb:"VCB",tcb:"TCB",mb:"MB",bidv:"BIDV",ctg:"VTB",acb:"ACB",tpb:"TPB",vpb:"VPB",shopee:"SP",tiktok:"TT",lazada:"LZ"};
function mono(k,sz=40){ const s=knSrc(k); return `<span class="mono" style="--mc:${s[2]};width:${sz}px;height:${sz}px;font-size:${Math.round(sz*(MONO[k].length>3?.24:.3))}px" aria-hidden="true">${MONO[k]}</span>`; }
let KN_SEED=7; const rnd=()=>{ KN_SEED=(KN_SEED*16807)%2147483647; return KN_SEED/2147483647; };
const TEN=["NGUYEN THI HOA","TRAN MINH TUAN","LE THU TRANG","PHAM VAN NAM","VO NGOC ANH","DANG THI MAI","BUI QUANG HUY"];
function nowStr(){ return new Date().toLocaleString("vi-VN",{hour:"2-digit",minute:"2-digit",day:"2-digit",month:"2-digit"}); }
function dongBo(k){ // demo: sinh dữ liệu như khi dịch vụ trả về, rồi đi qua cùng luồng đọc - đối soát - ghi sổ
  const s=knSrc(k), kn=S.kn[k]; KN_SEED=(S.nextId*97+k.length*13)%2147483647||7; const d=iso(HOM_NAY); let ds=[];
  if(s[3]==="nh"){
    const n=2+Math.floor(rnd()*3);
    for(let i=0;i<n;i++){ const x=Math.round((150+rnd()*900))*1000, ten=TEN[Math.floor(rnd()*TEN.length)];
      const mo=[`${ten} chuyen tien don hang`,`${ten} CK thanh toan don ao`,`${ten} chuyen khoan`,`MOMO ${ten} tien hang`][Math.floor(rnd()*4)];
      ds.push({ngay:d,so_tien:x,nguon:"sao_ke",mo_ta:`${s[1]} · ${mo}`,phi:0,thue:0}); }
    const sanOn=SAN.find(z=>S.kn[z[0]]?.on); // tiền sàn chuyển về: gộp nhiều đơn
    if(sanOn){ const cho=S.tx.filter(t=>t.nguon==="san"&&t.san===sanOn[0]&&!t.ve&&t.tt==="da_ghi");
      if(cho.length){ const tong=cho.reduce((a,t)=>a+t.so_tien-t.phi-t.thue,0); cho.forEach(t=>t.ve=1);
        ds.push({ngay:d,so_tien:tong,nguon:"sao_ke",mo_ta:`${s[1]} · ${sanOn[1].toUpperCase()} thanh toan doanh thu ${cho.length} don`,phi:0,thue:0,ds:sanOn[0]}); } }
    if(rnd()<.7) ds.push({ngay:d,so_tien:Math.round(200+rnd()*600)*1000,nguon:"sao_ke",mo_ta:`${s[1]} · Chi: nhap hang xuong may`,phi:0,thue:0});
  } else {
    const n=3+Math.floor(rnd()*3);
    for(let i=0;i<n;i++){ const x=Math.round((120+rnd()*700))*1000, ma=s[1].slice(0,2).toUpperCase()+(2600+Math.floor(rnd()*900));
      ds.push({ngay:d,so_tien:x,nguon:"san",san:k,mo_ta:`${s[1]} · Đơn ${ma} hoàn thành`,phi:Math.round(x*SAN.find(z=>z[0]===k)[3]),thue:Math.round(x*THUE_SAN),loai:"ban_hang",tc:.95}); }
  }
  ds=ds.map(g=>{ if(g.loai) return g; const [l,tc]=phanLoai(g.mo_ta); let t=tc;
    if(kn.mucdich==="lan"&&l!=="nhap_hang") t=Math.min(t,.6); return {...g,loai:/\bChi:/.test(g.mo_ta)?"nhap_hang":l,tc:/\bChi:/.test(g.mo_ta)?.9:t}; });
  const tx=ghiNhanKN(ds);
  kn.last=nowStr(); kn.n=(kn.n||0)+tx.length;
  const kq={da_ghi:0,cho_duyet:0,trung:0,bo_qua:0}; tx.forEach(g=>kq[g.tt]++);
  S.dongbo.unshift({t:kn.last,k,n:tx.length,...kq}); S.dongbo=S.dongbo.slice(0,60);
  log("Đồng bộ",{nguon:s[1],so_gd:tx.length}); return kq;
}
function ghiNhanKN(ds){ const out=[];
  for(const g of ds){ if(g.ds){ g.tt="bo_qua"; g.loai="khac"; g.tc=1; g.id=S.nextId++; S.tx.push(g); out.push(g); continue; }
    if(g.ma && S.tx.some(t=>t.ma===g.ma)) continue; out.push(...ghiNhan([g])); }
  return out; }
// ---- đọc file CSV sao kê / báo cáo sàn ----
function tachCSV(txt){ const sep=(txt.split("\n")[0].match(/;/g)||[]).length>(txt.split("\n")[0].match(/,/g)||[]).length?";":",";
  const rows=[]; let row=[],f="",q=false;
  for(let i=0;i<txt.length;i++){ const c=txt[i];
    if(q){ if(c==='"'){ if(txt[i+1]==='"'){f+='"';i++;} else q=false; } else f+=c; }
    else if(c==='"') q=true; else if(c===sep){ row.push(f); f=""; } else if(c==="\n"||c==="\r"){ if(c==="\r"&&txt[i+1]==="\n") i++; row.push(f); f=""; if(row.some(x=>x.trim())) rows.push(row); row=[]; } else f+=c; }
  row.push(f); if(row.some(x=>x.trim())) rows.push(row); return rows; }
const COT={ngay:["ngay giao dich","ngay","date","thoi gian","transaction date","ngay hoan thanh"],tien:["so tien","thanh tien","amount","tong tien","gia tri"],
  co:["ghi co","credit","tien vao","so tien ghi co","co"],no:["ghi no","debit","tien ra","so tien ghi no","no"],mota:["noi dung","mo ta","dien giai","description","chi tiet","ten san pham"],
  phi:["phi","fee","phi san","phi dich vu"],thue:["thue","tax","thue khau tru"],ma:["ma don","ma giao dich","so tham chieu","order id","reference","ma gd"]};
function timCot(hd){ const h=hd.map(x=>bodau(x).trim()); const m={};
  for(const [k,ds] of Object.entries(COT)){ let i=-1; for(const d of ds){ i=h.findIndex((x,j)=>x===d&&!Object.values(m).includes(j)); if(i>=0) break; }
    if(i<0) for(const d of ds){ if(d.length<3) continue; i=h.findIndex((x,j)=>x.includes(d)&&!Object.values(m).includes(j)); if(i>=0) break; }
    if(i>=0) m[k]=i; } return m; }
const soVN=v=>{ v=String(v||"").replace(/[^\d,.\-]/g,""); if(!v) return 0; if(/^\-?\d{1,3}([.,]\d{3})+$/.test(v)) return +v.replace(/[.,]/g,""); return Math.round(parseFloat(v.replace(",","."))||0); };
function ngayVN(v){ v=String(v||"").trim(); let m=v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/); if(m) return `${m[1]}-${m[2].padStart(2,"0")}-${m[3].padStart(2,"0")}`;
  m=v.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/); if(m) return `${m[3]}-${m[2].padStart(2,"0")}-${m[1].padStart(2,"0")}`; return iso(HOM_NAY); }
function docFile(k,txt){ const s=knSrc(k), rows=tachCSV(txt.replace(/^﻿/,"")); if(rows.length<2) return {loi:"File cần có dòng tiêu đề và ít nhất một dòng dữ liệu."};
  let hi=rows.findIndex(r=>{ const m=timCot(r); return m.ngay!=null&&(m.tien!=null||m.co!=null||m.no!=null); });
  if(hi<0) return {loi:"Không tìm thấy cột ngày và số tiền. Hãy đổi tên cột thành Ngày, Số tiền (hoặc Ghi có/Ghi nợ), Nội dung."};
  const m=timCot(rows[hi]), ds=[];
  for(const r of rows.slice(hi+1)){ let x=0, chi=false;
    if(m.co!=null||m.no!=null){ const c=soVN(r[m.co]), n=soVN(r[m.no]); if(c>0) x=c; else if(n>0){ x=n; chi=true; } }
    else { x=soVN(r[m.tien]); if(x<0){ x=-x; chi=true; } }
    if(!x) continue; const mo=(r[m.mota]||"").trim();
    const g={ngay:ngayVN(r[m.ngay]),so_tien:x,nguon:s[3]==="san"?"san":"sao_ke",mo_ta:`${s[1]} · ${mo||"(không có nội dung)"}`.slice(0,200),phi:soVN(r[m.phi]),thue:soVN(r[m.thue]),ma:r[m.ma]?k+":"+r[m.ma].trim():null};
    if(s[3]==="san"){ g.san=k; g.loai="ban_hang"; g.tc=.95; if(!g.thue) g.thue=Math.round(x*THUE_SAN); }
    else { const sanK=SAN.find(z=>bodau(mo).includes(bodau(z[1]).split(" ")[0])); if(sanK&&!chi){ g.ds=sanK[0]; }
      else { const [l,tc]=phanLoai(mo); g.loai=chi?(l==="khac"?"nhap_hang":l):l; g.tc=chi?Math.min(tc,.75):(S.kn[k]?.mucdich==="lan"&&l!=="nhap_hang"?Math.min(tc,.6):tc); } }
    ds.push(g); }
  if(!ds.length) return {loi:"Không đọc được dòng nào có số tiền."};
  const tx=ghiNhanKN(ds), kq={da_ghi:0,cho_duyet:0,trung:0,bo_qua:0}; tx.forEach(g=>kq[g.tt]++);
  const kn=S.kn[k]; kn.on=true; kn.last=nowStr(); kn.n=(kn.n||0)+tx.length; if(!kn.cach) kn.cach="file";
  S.dongbo.unshift({t:kn.last,k,n:tx.length,...kq,file:1}); log("Nạp file",{nguon:s[1],so_gd:tx.length,bo_trung_ma:ds.length-tx.length});
  return {kq,n:tx.length,bo:ds.length-tx.length,cot:Object.keys(m)}; }
let KN_SEL="";
function pKetNoi(){
  S.kn=S.kn||{}; S.dongbo=S.dongbo||[]; [...NH,...SAN].forEach(x=>S.kn[x[0]]=S.kn[x[0]]||{on:false});
  const on=Object.entries(S.kn).filter(([k,v])=>v.on), tong=on.reduce((a,[k,v])=>a+(v.n||0),0);
  const choKN=S.tx.filter(t=>(t.nguon==="sao_ke"||t.nguon==="san")&&(t.tt==="cho_duyet"||t.tt==="trung")).length;
  let h=`<div><div class="ph"><span class="chip">${ic("bank",30)}</span><h1>Ngân hàng & sàn</h1></div><p class="sub">Kết nối một lần, giao dịch tự chảy vào sổ. Khoản chắc chắn thì tự ghi, khoản chưa rõ thì vào Chờ duyệt, tiền sàn chuyển về được đối soát để không tính doanh thu hai lần.</p></div>
  <div class="grid g4">${kpiCard("cloud","Nguồn đang kết nối",`${on.length} / ${NH.length+SAN.length}`,`${on.filter(([k])=>knSrc(k)[3]==="nh").length} ngân hàng · ${on.filter(([k])=>knSrc(k)[3]==="san").length} sàn`,null)}
   ${kpiCard("receipt","Giao dịch đã đồng bộ",`${tong}`,"Từ khi kết nối",null)}${kpiCard("clock","Cần bạn xem",`${choKN} khoản`,`<a href="#cho-duyet">Mở Chờ duyệt</a>`,null)}
   ${kpiCard("cal","Lần cập nhật gần nhất",S.dongbo[0]?S.dongbo[0].t:"Chưa có",S.dongbo[0]?knSrc(S.dongbo[0].k)[1]:"Bấm Cập nhật ở một nguồn",null)}</div>
  <div class="row" style="justify-content:space-between"><h3 style="margin:0">Ngân hàng</h3>${on.length?`<button class="btn pri" data-act="dbtatca">${ic("cloud",20)}Cập nhật tất cả</button>`:""}</div>
  <div class="grid g4 kngrid">${NH.map(x=>knCard(x[0])).join("")}</div>
  <h3 style="margin:4px 0 0">Sàn thương mại điện tử</h3><div class="grid g4 kngrid">${SAN.map(x=>knCard(x[0])).join("")}<div class="card knnote"><b>Thuế sàn khấu trừ</b><p class="sub" style="font-size:.82rem;margin:.4em 0 0">Từ 01/7/2025, sàn có chức năng thanh toán khấu trừ và nộp thay thuế cho hộ, cá nhân bán hàng (Nghị định 117/2025/NĐ-CP). Với hàng hóa, mức được nêu là 1% GTGT và 0,5% TNCN trên doanh thu. Bản demo dùng 1,5% để ước tính khi báo cáo sàn không có cột thuế. Cần đối chiếu văn bản gốc.</p></div></div>`;
  if(KN_SEL) h+=knChiTiet(KN_SEL);
  h+=doiSoatSan();
  h+=`<div class="card"><h3>${ic("clip",24)}Nhật ký đồng bộ</h3>${S.dongbo.length?`<div class="tblw"><table><thead><tr><th>Lúc</th><th>Nguồn</th><th>Cách</th><th>Số giao dịch</th><th>Tự ghi</th><th>Chờ duyệt</th><th>Nghi trùng</th><th>Tiền sàn về</th></tr></thead><tbody>${S.dongbo.slice(0,12).map(d=>`<tr><td>${d.t}</td><td>${esc(knSrc(d.k)[1])}</td><td>${d.file?"File":"Tự động"}</td><td>${d.n}</td><td>${d.da_ghi}</td><td>${d.cho_duyet}</td><td>${d.trung}</td><td>${d.bo_qua}</td></tr>`).join("")}</tbody></table></div>`:'<p class="sub">Chưa có lần đồng bộ nào.</p>'}</div>
  <div class="card"><h3>${ic("lock",24)}Bảo mật và giới hạn của bản demo</h3><ul class="sub" style="font-size:.86rem;padding-left:18px;margin:0">
   <li>Ngân hàng: Ngân hàng Nhà nước cho triển khai Open API từ 01/3/2025 (Thông tư 64/2024/TT-NHNN). Trước khi ngân hàng mở API cho ứng dụng nhỏ, cách thực tế là dùng dịch vụ đọc biến động số dư như Casso hoặc SePay. Người bán cấp quyền <b>chỉ đọc</b>, Sổ Sách AI không giữ mật khẩu ngân hàng.</li>
   <li>Sàn: Shopee, TikTok Shop, Lazada đều có cổng đối tác (Open Platform) nhưng ứng dụng phải được sàn duyệt. Trong lúc chờ, người bán tải báo cáo đơn hàng dạng CSV.</li>
   <li>Bản demo không gọi mạng. Nút Cập nhật sinh giao dịch giả lập để minh họa luồng; nạp file CSV thì đọc dữ liệu thật trên máy bạn.</li></ul></div>`;
  return h+foot;
}
function knCard(k){ const s=knSrc(k), v=S.kn[k]||{};
  return `<div class="card kn ${v.on?"on":""} ${KN_SEL===k?"sel":""}"><div class="row" style="flex-wrap:nowrap;justify-content:space-between;align-items:flex-start">${mono(k)}${v.on?pill("Đang kết nối","p-ok"):pill("Chưa kết nối","p-mute")}</div>
   <b style="display:block;margin-top:10px">${esc(s[1])}</b><div class="sub" style="font-size:.78rem;min-height:2.4em">${v.on?`${(s[3]==="nh"?CACH_NH:CACH_SAN)[v.cach||"api"].split(" (")[0]} · ${v.last?"cập nhật "+v.last:"chưa cập nhật"}`:s[3]==="nh"?"Tự động, file sao kê hoặc tin nhắn":"Open Platform hoặc báo cáo CSV"}</div>
   <div class="row" style="margin-top:8px;gap:6px">${v.on?`<button class="btn sm pri" data-db="${k}">Cập nhật</button><button class="btn sm" data-knsel="${k}">Cài đặt</button>`:`<button class="btn sm pri" data-knsel="${k}">Kết nối</button>`}</div></div>`; }
function knChiTiet(k){ const s=knSrc(k), v=S.kn[k], C=s[3]==="nh"?CACH_NH:CACH_SAN, c=v.cach||"api";
  return `<div class="card knbox" id="knbox"><div class="row" style="justify-content:space-between"><div class="row" style="flex-wrap:nowrap">${mono(k,46)}<div><b>${esc(s[1])}</b><div class="sub" style="font-size:.82rem">Chọn cách lấy dữ liệu</div></div></div><button class="btn sm" data-knsel="">Đóng</button></div>
   <div class="tabs" role="tablist" style="margin:12px 0">${Object.entries(C).map(([ck,cv])=>`<button role="tab" aria-selected="${c===ck}" data-kncach="${k}:${ck}">${ck==="api"?ic("cloud",20):ck==="file"?ic("doc",20):ic("chat",20)}${cv.split(" (")[0]}</button>`).join("")}</div>
   ${c==="api"?`<p class="sub" style="font-size:.86rem">${esc(C.api)}. Khi có tiền vào hoặc ra, dịch vụ gửi thông báo tới Sổ Sách AI kèm ngày, số tiền, nội dung chuyển khoản, mã tham chiếu. Mã tham chiếu dùng để không ghi một giao dịch hai lần.</p>
     ${s[3]==="nh"?`<label for="md">Tài khoản này dùng cho</label><select id="md" data-knmd="${k}"><option value="kd" ${v.mucdich!=="lan"?"selected":""}>Chỉ kinh doanh</option><option value="lan" ${v.mucdich==="lan"?"selected":""}>Lẫn cả chi tiêu cá nhân (mọi khoản vào sẽ hỏi lại)</option></select>`:""}
     <div class="row" style="margin-top:12px">${v.on?`<button class="btn pri" data-db="${k}">${ic("cloud",20)}Cập nhật ngay</button><button class="btn" data-kntat="${k}">Ngắt kết nối</button>`:`<button class="btn pri" data-knbat="${k}">${ic("lock",20)}Cho phép đọc giao dịch (giả lập)</button>`}</div>`
   :c==="file"?`<p class="sub" style="font-size:.86rem">Tải file CSV xuất từ ${s[3]==="nh"?"internet banking (sao kê)":"trang người bán (báo cáo đơn hàng)"}. Trợ lý tự tìm cột <b>Ngày</b>, <b>Số tiền</b> (hoặc <b>Ghi có / Ghi nợ</b>), <b>Nội dung</b>${s[3]==="san"?", <b>Phí</b>, <b>Thuế</b>, <b>Mã đơn</b>":", <b>Mã giao dịch</b>"}, không phân biệt có dấu hay không. Dòng có mã đã nạp sẽ bị bỏ qua.</p>
     <input type="file" id="knfile" data-k="${k}" accept=".csv,text/csv,text/plain"><details style="margin-top:8px"><summary>Hoặc dán nội dung CSV</summary><textarea id="kncsv" rows="5" placeholder="${s[3]==="nh"?"Ngày,Số tiền ghi có,Số tiền ghi nợ,Nội dung,Mã giao dịch\n10/11/2026,450000,,NGUYEN VAN A chuyen tien don ao,FT001":"Mã đơn,Ngày hoàn thành,Thành tiền,Phí sàn,Thuế khấu trừ\nSP001,10/11/2026,350000,42000,5250"}"></textarea><button class="btn sm" data-kncsv="${k}" style="margin-top:6px">Đọc dữ liệu dán vào</button></details><div id="knkq"></div>`
   :`<p class="sub" style="font-size:.86rem">Dán tin nhắn hoặc thông báo biến động số dư, mỗi dòng một tin. Cách này dùng được với mọi ngân hàng.</p><textarea id="knsms" rows="4" placeholder="TK 0123xxx +450,000VND 10/11 ND: NGUYEN VAN A chuyen tien don ao"></textarea><button class="btn sm pri" data-knsms="${k}" style="margin-top:6px">Đọc tin nhắn</button>`}</div>`; }
function doiSoatSan(){ const rows=SAN.map(([k,ten])=>{ const don=S.tx.filter(t=>t.nguon==="san"&&(t.san===k||(!t.san&&k==="shopee"&&false))&&t.tt==="da_ghi");
   const dt=don.reduce((a,t)=>a+t.so_tien,0), phi=don.reduce((a,t)=>a+t.phi,0), thue=don.reduce((a,t)=>a+t.thue,0), ve=S.tx.filter(t=>t.ds===k).reduce((a,t)=>a+t.so_tien,0);
   return {k,ten,n:don.length,dt,phi,thue,thuc:dt-phi-thue,ve}; }).filter(r=>r.n||r.ve);
  if(!rows.length) return "";
  return `<div class="card"><h3>${ic("search",24)}Đối soát tiền sàn với ngân hàng</h3><p class="sub" style="font-size:.84rem">Sàn chuyển tiền về theo đợt, gộp nhiều đơn và đã trừ phí, thuế. Khoản đó không phải doanh thu mới nên không cộng lại vào sổ.</p>
   <div class="tblw"><table><thead><tr><th>Sàn</th><th>Đơn</th><th>Doanh thu đơn</th><th>Phí sàn</th><th>Thuế sàn khấu trừ</th><th>Thực nhận dự kiến</th><th>Đã về tài khoản</th><th>Còn chờ về</th></tr></thead><tbody>${rows.map(r=>`<tr><td><span class="row" style="flex-wrap:nowrap;gap:8px">${mono(r.k,26)}${esc(r.ten)}</span></td><td>${r.n}</td><td>${tien(r.dt)}</td><td>${tien(r.phi)}</td><td>${tien(r.thue)}</td><td><b>${tien(r.thuc)}</b></td><td>${tien(r.ve)}</td><td>${r.thuc-r.ve>0?pill(tien(r.thuc-r.ve),"p-warn"):pill("Đã khớp","p-ok")}</td></tr>`).join("")}</tbody></table></div></div>`; }
