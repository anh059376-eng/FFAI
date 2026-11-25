# patch7.py · Đợt nâng cấp 22/11/2026 theo góp ý:
#  kênh bán (sàn/web/MXH/tại quầy), đọc ảnh bằng Gemini, ngưỡng tự chỉnh + 3 mốc cảnh báo, loại riêng (nút +),
#  Chờ duyệt gọn (nút Sửa), thanh bên theo doanh nghiệp (ảnh + tên), tách trang quản trị, Trợ lý làm trọng tâm + linh vật "Bé Sổ",
#  bảo mật 2 lớp (ứng dụng xác thực TOTP của Supabase + lưu số điện thoại).
# Dùng: python3 patch7.py <app.js|demo_tpl.html> [app.css]
import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
css_p = sys.argv[2] if len(sys.argv) > 2 else None
css = open(css_p, encoding='utf-8').read() if css_p else None

def R(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, f'{p}: tìm thấy {c} lần (cần {n}): {a[:90]!r}'
    s = s.replace(a, b)

# ---------- 1. Hằng số: kênh bán, loại riêng, mốc cảnh báo, chứng từ ----------
R(r'''function loaiPill(t){ return t.loai==="ban_hang"&&t.so_tien<0?pill("Hoàn tiền / trả hàng","p-bad"):pill(LOAI[t.loai],LOAI_P[t.loai]); }''',
r'''function loaiPill(t){ return t.loai==="ban_hang"&&t.so_tien<0?pill("Hoàn tiền / trả hàng","p-bad"):pill(tenNhan(t)||LOAI[t.loai],LOAI_P[t.loai]); }
// Kênh bán: tách doanh thu sàn (đã bị sàn khấu trừ thuế thay) với doanh thu tự bán (website, mạng xã hội, tại quầy) để kê khai đúng.
const KENH = {shopee:"Shopee",tiktok:"TikTok Shop",lazada:"Lazada",san_khac:"Sàn khác",web:"Website",mxh:"Mạng xã hội",tai_quay:"Tại quầy",khac:"Chưa rõ kênh"};
const NHOM_KENH = {shopee:"san",tiktok:"san",lazada:"san",san_khac:"san",web:"web",mxh:"mxh",tai_quay:"tai_quay",khac:"khac"};
const NHOM_KENH_TEN = {san:"Sàn TMĐT",web:"Website riêng",mxh:"Mạng xã hội",tai_quay:"Bán trực tiếp",khac:"Chưa rõ kênh"};
const NHOM_KENH_MAU = {san:"#EE8099",web:"#7491EC",mxh:"#9483F2",tai_quay:"#62C3A7",khac:"#B8B2CC"};
function doanKenh(v){ const b=bodau(v);
  if(/shopee/.test(b)) return "shopee"; if(/tiktok|tik tok/.test(b)) return "tiktok"; if(/lazada/.test(b)) return "lazada"; if(/\btiki\b|sendo/.test(b)) return "san_khac";
  if(/\bweb(site)?\b/.test(b)) return "web"; if(/facebook|\bfb\b|zalo|insta|livestream|\blive\b|inbox|messenger/.test(b)) return "mxh";
  if(/tai quay|tai shop|tai cua hang|khach le|tien mat|\btm\b/.test(b)) return "tai_quay"; return "khac"; }
function kenhCua(t){ if(t.kenh&&KENH[t.kenh]) return t.kenh; if(t.nguon==="san") return SAN.some(x=>x[0]===t.san)?t.san:"san_khac"; if(t.nguon==="tien_mat") return "tai_quay"; return doanKenh(t.mo_ta||""); }
// Loại riêng do người bán tự thêm; mỗi loại thuộc một nhóm gốc để sổ S1a và cảnh báo ngưỡng vẫn cộng đúng.
function loaiRieng(){ return (typeof S!=="undefined"&&S&&S.cfg&&S.cfg.loai_rieng)||[]; }
function tenNhan(t){ if(!t.nhan) return ""; const r=loaiRieng().find(x=>x.id===t.nhan); return r?r.ten:""; }
const MOC_MD=[.7,.8,.9], NGUONG_MIN=100_000_000;
function mocCB(){ const m=(typeof S!=="undefined"&&S&&S.cfg&&Array.isArray(S.cfg.moc)&&S.cfg.moc.length)?S.cfg.moc:MOC_MD; return [...m].map(Number).filter(x=>x>0&&x<1).sort((a,b)=>a-b); }
function deXuatMoc(tq){ const r=tq&&S.cfg.nguong?tq.dk/S.cfg.nguong:0;
  if(r>=1) return {m:[.6,.75,.9],ly:"Với tốc độ hiện tại, cả năm dự kiến vượt ngưỡng. Nên báo sớm hơn để kịp chuẩn bị hóa đơn, sổ sách."};
  if(r>=.7) return {m:[.7,.8,.9],ly:"Cả năm dự kiến đạt 70–100% ngưỡng. Ba mốc 70/80/90% là vừa đủ."};
  return {m:[.8,.9,.95],ly:"Cả năm dự kiến dưới 70% ngưỡng. Báo muộn hơn để đỡ cảnh báo thừa."}; }
const TEN_MOC=["Lưu ý","Cảnh báo","Khẩn"];
const CHUNG_TU={bien_lai_chuyen_khoan:"biên lai chuyển khoản",hoa_don_ban_hang:"hóa đơn bán hàng",hoa_don_mua_hang:"hóa đơn mua / nhập hàng",don_hang_san:"đơn hàng trên sàn",tin_nhan:"ảnh chụp tin nhắn",sao_ke:"sao kê",khac:"ảnh khác"};''')

# ---------- 2. Đọc bằng quy tắc: thêm kênh ----------
R(r'''kq.push({ngay:docNgay(dong,md),so_tien:st,loai,nguon:ng,mo_ta:dong.slice(0,200),tc,phi:0,thue:0});''',
  r'''kq.push({ngay:docNgay(dong,md),so_tien:st,loai,nguon:ng,mo_ta:dong.slice(0,200),tc,phi:0,thue:0,kenh:doanKenh(dong)});''')

# ---------- 3. Gọi AI: tên hàm cấu hình được, gửi loại riêng, nhận kênh/nhãn, hỗ trợ ảnh ----------
R(r'''const AI_URL = CFG_SB.supabaseUrl ? CFG_SB.supabaseUrl.replace(/\/$/,"")+"/functions/v1/doc-giao-dich" : "";''',
  r'''const AI_URL = CFG_SB.supabaseUrl ? CFG_SB.supabaseUrl.replace(/\/$/,"")+"/functions/v1/"+(window.SOSACH_AI_FN||"doc-giao-dich") : "";''')
R(r'''async function docBangAI(text, md){
  if(!AI_URL||!CFG_SB.supabaseAnonKey) throw new Error("chưa cấu hình máy chủ AI");
  const ve=await veAI(), ctl=new AbortController(), hen=setTimeout(()=>ctl.abort(),25000);
  try{
    const r=await fetch(AI_URL,{method:"POST",signal:ctl.signal,headers:{"Content-Type":"application/json","Authorization":"Bearer "+ve,"apikey":CFG_SB.supabaseAnonKey},body:JSON.stringify({text,hom_nay:iso(md)})});''',
r'''async function docBangAI(text, md, anh){
  if(!AI_URL||!CFG_SB.supabaseAnonKey) throw new Error("chưa cấu hình máy chủ AI");
  const ve=await veAI(), ctl=new AbortController(), hen=setTimeout(()=>ctl.abort(),anh?45000:25000);
  try{
    const lr=loaiRieng().map(x=>({ten:x.ten,nhom:x.nhom}));
    const r=await fetch(AI_URL,{method:"POST",signal:ctl.signal,headers:{"Content-Type":"application/json","Authorization":"Bearer "+ve,"apikey":CFG_SB.supabaseAnonKey},body:JSON.stringify({text,hom_nay:iso(md),loai_rieng:lr,...(anh?{image:anh.data,mime:anh.mime}:{})})});''')
R(r'''    const soQT=new Set(docQuyTac(chuanHoaNoi(text),md).map(g=>Math.abs(g.so_tien)));''',
  r'''    const soQT=new Set(anh?[]:docQuyTac(chuanHoaNoi(text),md).map(g=>Math.abs(g.so_tien)));''')
R(r'''      return {ngay:g.ngay,so_tien:g.so_tien,loai:g.loai,nguon:g.tien_mat?"tien_mat":"tin_nhan",mo_ta:String(g.mo_ta||text).slice(0,200),tc,phi:0,thue:0,''',
  r'''      const nr=g.nhan?loaiRieng().find(x=>bodau(x.ten)===bodau(g.nhan)):null;
      return {ngay:g.ngay,so_tien:g.so_tien,loai:nr?nr.nhom:g.loai,nhan:nr?nr.id:undefined,kenh:g.kenh&&g.kenh!=="khac"?g.kenh:doanKenh(g.mo_ta||text),nguon:anh?"anh":g.tien_mat?"tien_mat":"tin_nhan",mo_ta:String((anh?"Ảnh: ":"")+(g.mo_ta||text)).slice(0,200),tc:anh?Math.min(tc,.75):tc,phi:0,thue:0,''')
R(r'''    return {ds,model:d.model,ms:d.ms};''', r'''    return {ds,model:d.model,ms:d.ms,chung_tu:d.chung_tu,mo_ta_anh:d.mo_ta_anh};''')

# ---------- 4. Ngưỡng tự chỉnh + nhiều mốc ----------
R(r'''  if(con<=0) kq.muc="da_vuot"; else if(kq.tl>=MUC_CANH_BAO||kq.cham) kq.muc="sap_cham";''',
  r'''  kq.moc=mocCB().filter(m=>kq.tl>=m).length;
  if(con<=0) kq.muc="da_vuot"; else if(kq.moc>0||kq.cham) kq.muc="sap_cham";''')
R(r'''function apDungCfg(){ const c={...CFG_MD,...(ME&&ME.cfg||{})}; NGUONG_TU_GHI=c.tu_ghi; MUC_CANH_BAO=c.canh_bao; THUE_SAN=THUE_NGANH[c.nganh]??.015; if(S&&S.cfg){ S.cfg.nguong=c.nguong; } }''',
  r'''function apDungCfg(){ const c={...CFG_MD,...(ME&&ME.cfg||{})}; NGUONG_TU_GHI=c.tu_ghi; MUC_CANH_BAO=c.canh_bao; THUE_SAN=THUE_NGANH[c.nganh]??.015; if(S&&S.cfg){ S.cfg.nguong=S.cfg.nguong_rieng>=NGUONG_MIN?S.cfg.nguong_rieng:c.nguong; MUC_CANH_BAO=mocCB()[0]||c.canh_bao; } }''')
R(r'''  return {n:s.tx.length,dt,tl:dt/(cfg.nguong||1),''', r'''  return {n:s.tx.length,dt,tl:dt/((s.cfg&&s.cfg.nguong_rieng)||cfg.nguong||1),''')
# Đồng hồ: vẽ vạch cho từng mốc
R(r'''function gauge(p){ const v=Math.max(0,Math.min(p,1.2)), ang=-90+Math.min(v,1)*180;''',
  r'''function gauge(p,mocs=[.8]){ const v=Math.max(0,Math.min(p,1.2)), ang=-90+Math.min(v,1)*180;''')
R(r'''   <line x1="${(100+80*Math.cos(Math.PI*1.8)).toFixed(1)}" y1="${(100+80*Math.sin(Math.PI*1.8)).toFixed(1)}" x2="${(100+58*Math.cos(Math.PI*1.8)).toFixed(1)}" y2="${(100+58*Math.sin(Math.PI*1.8)).toFixed(1)}" stroke="var(--fg)" stroke-width="2" opacity=".5"/>''',
  r'''   ${mocs.map(m=>`<line x1="${(100+80*Math.cos(Math.PI*(1+m))).toFixed(1)}" y1="${(100+80*Math.sin(Math.PI*(1+m))).toFixed(1)}" x2="${(100+58*Math.cos(Math.PI*(1+m))).toFixed(1)}" y2="${(100+58*Math.sin(Math.PI*(1+m))).toFixed(1)}" stroke="var(--fg)" stroke-width="2" opacity=".55"/>`).join("")}''')
R(r'''  h+=`<div class="card meter"><div class="gaugebox">${gauge(tq.tl)}<div><h3 style="margin:0">Doanh thu lũy kế so với ngưỡng ${gon(S.cfg.nguong)}/năm</h3><p class="sub" style="font-size:.86rem">Đồng hồ chuyển từ xanh sang hồng khi tiến gần ngưỡng. Vạch đậm là mốc cảnh báo sớm 80%.</p>
   <div class="track"><div class="fill" style="width:${Math.min(tq.tl,1)*100}%;background:${mau}"></div><div class="mk" style="left:80%"></div><div class="ml" style="left:80%">Cảnh báo sớm 80%</div><div class="mk" style="left:${dkp}%;background:${mau};opacity:.5;width:3px"></div></div>''',
  r'''  const mocs=mocCB();
  h+=`<div class="card meter"><div class="gaugebox">${gauge(tq.tl,mocs)}<div><h3 style="margin:0">Doanh thu lũy kế so với ngưỡng ${gon(S.cfg.nguong)}/năm</h3><p class="sub" style="font-size:.86rem">Các vạch là mốc cảnh báo ${mocs.map(m=>Math.round(m*100)+"%").join(" · ")}. <a href="#cai-dat">Chỉnh ngưỡng và mốc</a></p>
   <div class="track"><div class="fill" style="width:${Math.min(tq.tl,1)*100}%;background:${mau}"></div>${mocs.map((m,i)=>`<div class="mk" style="left:${m*100}%"></div>${i===mocs.length-1?`<div class="ml" style="left:${m*100}%">${mocs.map(x=>Math.round(x*100)).join("/")}%</div>`:""}`).join("")}<div class="mk" style="left:${dkp}%;background:${mau};opacity:.5;width:3px"></div></div>''')
R(r'''  else if(tq.muc==="sap_cham") h+=`<div class="alert a-warn">${ic("warn",26)}<span><b>Sắp chạm ngưỡng.</b> ''',
  r'''  else if(tq.muc==="sap_cham") h+=`<div class="alert ${tq.moc>=3?"a-bad":"a-warn"}">${ic("warn",26)}<span><b>${tq.moc?`${TEN_MOC[Math.min(tq.moc,3)-1]}: đã qua mốc ${Math.round(mocs[tq.moc-1]*100)}% ngưỡng.`:"Sắp chạm ngưỡng."}</b> ''')

# ---------- 5. Doanh thu theo kênh bán (thay vòng "theo nguồn") ----------
R(r'''   <div class="card"><h3>${ic("coin",24)}Doanh thu theo nguồn</h3><div class="rings">${Object.entries(bn).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v],i)=>`<div>${ring(v/tot*100,cols[i])}<div class="nm">${ic(icn[k]||"spark",26)}<span><b style="color:var(--fg)">${NGUON[k]||k}</b><br>${gon(v)}</span></div></div>`).join("")}</div></div></div>`;''',
  r'''   ${kenhCard(ban)}</div>`;''')
R(r'''function pTongQuan(){''', r'''function kenhCard(ban){
  const g={}, sanCt={}; ban.forEach(t=>{ const k=kenhCua(t), n=NHOM_KENH[k]; g[n]=g[n]||{v:0,n:0}; g[n].v+=t.so_tien; if(t.so_tien>0) g[n].n++; if(n==="san") sanCt[k]=(sanCt[k]||0)+t.so_tien; });
  const tot=Object.values(g).reduce((a,x)=>a+x.v,0)||1, ds=Object.entries(g).sort((a,b)=>b[1].v-a[1].v);
  const vSan=(g.san||{v:0}).v, vTu=tot-vSan-((g.khac||{v:0}).v);
  return `<div class="card"><h3>${ic("coin",24)}Doanh thu theo kênh bán</h3>
   <div class="kenhbar">${ds.map(([n,x])=>`<i style="width:${Math.max(x.v/tot*100,0)}%;background:${NHOM_KENH_MAU[n]}" title="${NHOM_KENH_TEN[n]}"></i>`).join("")}</div>
   ${ds.map(([n,x])=>`<div class="kenhrow"><span class="dot" style="background:${NHOM_KENH_MAU[n]}"></span><div><b>${NHOM_KENH_TEN[n]}</b>${n==="san"?`<div class="sub" style="font-size:.76rem">${Object.entries(sanCt).map(([k,v])=>`${KENH[k]} ${gon(v)}`).join(" · ")}</div>`:""}<div class="sub" style="font-size:.76rem">${x.n} đơn · TB ${gon(x.n?x.v/x.n:0)}/đơn</div></div><div class="n"><b>${gon(x.v)}</b><div class="sub" style="font-size:.76rem">${(x.v/tot*100).toFixed(0)}%</div></div></div>`).join("")}
   <div class="sub" style="font-size:.78rem;margin-top:8px;line-height:1.45">Sàn đã khấu trừ thuế thay trên <b>${gon(vSan)}</b> (NĐ 117/2025/NĐ-CP). Phần tự bán qua website, mạng xã hội, tại quầy (<b>${gon(Math.max(vTu,0))}</b>) bạn tự kê khai.${g.khac?` Còn ${gon(g.khac.v)} chưa rõ kênh, sửa ở Chờ duyệt hoặc Tất cả giao dịch.`:""}</div></div>`; }
function pTongQuan(){''')
# txRow: thêm nhãn kênh cho khoản bán
R(r'''<div>${loaiPill(t)}${ttPill(t)}<div class="d">''', r'''<div>${loaiPill(t)}${t.loai==="ban_hang"&&kenhCua(t)!=="khac"?pill(KENH[kenhCua(t)],"p-info"):""}${ttPill(t)}<div class="d">''')

# ---------- 6. Trợ lý trọng tâm + linh vật Bé Sổ + loại riêng ----------
R(r'''const PAGES_SELLER=[["tong-quan","home","Tổng quan","Hằng ngày"],["tro-ly","chat","Trợ lý ghi sổ","Hằng ngày"],''',
  r'''const PAGES_SELLER=[["tro-ly","chat","Trợ lý ghi sổ","Hằng ngày"],["tong-quan","home","Tổng quan","Hằng ngày"],''')
R(r'''location.hash=APP==="admin"?"quan-tri":"tong-quan";''', r'''location.hash=APP==="admin"?"quan-tri":"tro-ly";''')
R(r''':["tong-quan","tro-ly","cho-duyet","ket-noi"];''', r''':["tro-ly","tong-quan","cho-duyet","ket-noi"];''')
R(r'''function pTroLy(){''', r'''let PET={tt:"cho",msg:""}, THEM_LOAI=false;
function petSvg(){ return `<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="pb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#CFC6FF"/><stop offset="1" stop-color="#8B7CF6"/></linearGradient><linearGradient id="pp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#EDE9FF"/></linearGradient></defs>
  <ellipse class="bong" cx="60" cy="112" rx="30" ry="5" fill="#4C3C8C" opacity=".16"/>
  <g class="than"><path class="ang" d="M60 14 L60 4" stroke="#8B7CF6" stroke-width="3" stroke-linecap="round"/><circle class="sao" cx="60" cy="4" r="5" fill="#F5C451"/>
  <rect x="18" y="16" width="84" height="88" rx="26" fill="url(#pb)"/><rect x="26" y="24" width="68" height="62" rx="18" fill="url(#pp)"/>
  <path d="M34 74h52M34 80h34" stroke="#C9C0FF" stroke-width="3" stroke-linecap="round"/>
  <g class="mat"><g class="mo"><ellipse cx="45" cy="50" rx="7" ry="9" fill="#2A2350"/><ellipse cx="75" cy="50" rx="7" ry="9" fill="#2A2350"/><circle cx="47.5" cy="46.5" r="2.6" fill="#fff"/><circle cx="77.5" cy="46.5" r="2.6" fill="#fff"/></g>
  <g class="cuoi"><path d="M38 52q7-9 14 0M68 52q7-9 14 0" stroke="#2A2350" stroke-width="3.5" fill="none" stroke-linecap="round"/></g></g>
  <ellipse cx="35" cy="64" rx="6" ry="3.5" fill="#EE8099" opacity=".45"/><ellipse cx="85" cy="64" rx="6" ry="3.5" fill="#EE8099" opacity=".45"/>
  <path class="mieng" d="M53 64q7 6 14 0" stroke="#2A2350" stroke-width="3" fill="none" stroke-linecap="round"/>
  <g class="hoi"><circle cx="104" cy="22" r="12" fill="#fff" stroke="#C9C0FF" stroke-width="2"/><text x="104" y="28" text-anchor="middle" font-size="17" font-weight="800" fill="#8B7CF6">?</text></g>
  <g class="cham"><circle cx="96" cy="18" r="3" fill="#8B7CF6"/><circle cx="105" cy="13" r="3" fill="#8B7CF6"/><circle cx="114" cy="8" r="3" fill="#8B7CF6"/></g></g></svg>`; }
function petLoi(){ const c=cho().length;
  if(PET.msg) return PET.msg;
  return c?`Còn <b>${c} khoản</b> mình chưa chắc, bạn xem giúp ở dưới hoặc trong <a href="#cho-duyet">Chờ duyệt</a> nha.`:"Hôm nay bán gì, chi gì cứ nhắn mình như nhắn bạn bè. Gửi ảnh biên lai, hóa đơn cũng được!"; }
function hoiCard(t){ const lr=loaiRieng();
  return `<div class="msg"><div class="who">Bé Sổ</div>${t.tt==="trung"
    ?`Khoản <b>${tien(t.so_tien)}</b> ngày ${vn(t.ngay)} <i>(${esc(t.mo_ta.slice(0,60))})</i> giống giao dịch GD${String(t.trung).padStart(5,"0")} đã có. Có phải cùng một lần bán không?<div class="row" style="margin-top:8px"><button class="btn sm" data-xn="${t.id}:bo_qua">Đúng, bỏ khoản này</button><button class="btn sm" data-xn="${t.id}:da_ghi">Không, là đơn khác</button></div>`
    :`Khoản <b>${tien(t.so_tien)}</b> ngày ${vn(t.ngay)} <i>(${esc(t.mo_ta.slice(0,60))})</i> là tiền gì vậy bạn?${t.ly_do?`<div class="sub" style="font-size:.82rem;margin-top:2px">AI hiểu: ${esc(t.ly_do)}${t.loai&&t.loai!=="khac"?` · đoán là <b>${tenNhan(t)||LOAI[t.loai]}</b>`:""}</div>`:""}<div class="row" style="margin-top:8px"><button class="btn sm" data-xn="${t.id}:da_ghi:ban_hang">${ic("bag",20)}Bán hàng</button><button class="btn sm" data-xn="${t.id}:da_ghi:nhap_hang">${ic("box",20)}Nhập hàng</button><button class="btn sm" data-xn="${t.id}:da_ghi:ca_nhan">${ic("family",20)}Cá nhân</button>${lr.map(r=>`<button class="btn sm lr" data-xnr="${t.id}:${r.id}">${esc(r.ten)}</button>`).join("")}<button class="btn sm ghost themloai" data-act="themloai" title="Thêm loại doanh thu / chi phí riêng">＋ Loại khác</button><button class="btn sm" data-xn="${t.id}:bo_qua">Bỏ qua</button></div>`}</div>`; }
function themLoaiHtml(){ return THEM_LOAI?`<div class="themloaibox"><b>Thêm loại riêng</b><span class="sub" style="font-size:.8rem">Ví dụ: "Dịch vụ sửa đồ", "Bán sỉ", "Tiền ship thu hộ". Mỗi loại thuộc một nhóm để sổ vẫn cộng đúng.</span>
  <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:6px"><input id="lr_ten" type="text" maxlength="40" placeholder="Tên loại" style="flex:2;min-width:160px"><select id="lr_nhom" style="flex:1;min-width:140px"><option value="ban_hang">Thuộc doanh thu</option><option value="nhap_hang">Thuộc chi phí</option><option value="ca_nhan">Cá nhân (không vào sổ)</option></select><button class="btn pri sm" data-act="luuloai">Thêm</button><button class="btn sm" data-act="themloai">Đóng</button></div></div>`:""; }
function pTroLy(){''')
R(r'''  c+=hoi.map(t=>`<div class="msg"><div class="who">Trợ lý</div>${t.tt==="trung"''', r'''  c+=hoi.map(hoiCard).join("");
  const _cu=[].map(t=>`<div class="msg"><div class="who">Trợ lý</div>${t.tt==="trung"''')
R(r'''  return `<div><div class="ph"><span class="chip">${ic("chat",30)}</span><h1>Trợ lý ghi sổ</h1></div><p class="sub">Nhắn như nhắn cho người quen, mỗi dòng một giao dịch.</p></div>
  <div class="grid gchat"><div class="card"><div class="chat" id="chat">${c}</div>
   <div class="chatin"><textarea id="o" placeholder="Nhập, nói hoặc gửi ảnh giao dịch…" aria-label="Tin nhắn"></textarea><input type="file" id="fanh" accept="image/*" hidden><button class="btn sm ghost" data-act="anh" title="Gửi ảnh chuyển khoản, hóa đơn" aria-label="Gửi ảnh">${ic("cam",24)}</button><button class="btn sm ghost ${NGHE?"dangnghe":""}" data-act="mic" title="Nói giao dịch" aria-label="Nhập bằng giọng nói">${ic("mic",24)}</button><button class="btn pri" data-act="gui" aria-label="Gửi">${ic("send",22)}Gửi</button></div></div>
   <div class="card"><h3>Gợi ý thử nhanh</h3><div style="display:flex;flex-direction:column;gap:6px">${goiY.map(g=>`<button class="btn sm" data-goiy="${esc(g)}">${esc(g)}</button>`).join("")}</div>
   <div style="margin-top:12px;font-size:.84rem;line-height:1.45" class="sub"><div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:8px">${ic("cam",24)}<span><b>Gửi ảnh:</b> ảnh chụp chuyển khoản hoặc hóa đơn. Chữ trong ảnh được đọc ngay trên máy bạn; khoản đọc từ ảnh luôn chờ bạn duyệt.</span></div><div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:8px;margin-top:8px">${ic("mic",24)}<span><b>Nói:</b> bấm micro rồi nói, ví dụ "bán hai áo ba trăm nghìn tiền mặt" (Chrome, Edge, Safari).</span></div></div></div></div>`+foot;''',
  r'''  const homnay=iso(HOM_NAY), banHN=S.tx.filter(t=>t.tt==="da_ghi"&&t.loai==="ban_hang"&&t.ngay===homnay).reduce((a,t)=>a+t.so_tien,0), tq=tongQuan(1);
  const st=DANG_DOC?"nghi":PET.tt;
  return `<div class="card pethero"><div class="pet ${st}" role="img" aria-label="Linh vật Bé Sổ">${petSvg()}</div>
   <div class="petnoi"><div class="bubble"><b>Bé Sổ</b><span>${DANG_DOC?"Đang đọc, chờ mình xíu nha…":petLoi()}</span></div>
    <div class="petstat"><div class="mini"><div class="l">Bán hôm nay</div><b>${gon(banHN)}</b></div><div class="mini"><div class="l">Chờ duyệt</div><b>${cho().length} khoản</b></div><div class="mini"><div class="l">So với ngưỡng</div><b>${(tq.tl*100).toFixed(1)}%</b></div></div></div></div>
  <div class="card chatcard"><div class="chat" id="chat">${c}</div>
   ${themLoaiHtml()}
   <div class="goiy" aria-label="Gợi ý thử nhanh">${goiY.map(g=>`<button class="btn sm" data-goiy="${esc(g)}">${esc(g)}</button>`).join("")}<button class="btn sm ghost themloai" data-act="themloai">＋ Loại riêng</button></div>
   <div class="chatin"><textarea id="o" placeholder="Nhắn Bé Sổ: bán gì, chi gì… hoặc gửi ảnh biên lai" aria-label="Tin nhắn"></textarea><input type="file" id="fanh" accept="image/*" hidden><button class="btn sm ghost" data-act="anh" title="Gửi ảnh biên lai, hóa đơn, đơn sàn" aria-label="Gửi ảnh">${ic("cam",24)}</button><button class="btn sm ghost ${NGHE?"dangnghe":""}" data-act="mic" title="Nói giao dịch" aria-label="Nhập bằng giọng nói">${ic("mic",24)}</button><button class="btn pri" data-act="gui" aria-label="Gửi">${ic("send",22)}Gửi</button></div>
   <p class="sub" style="font-size:.78rem;margin:8px 4px 0">Ảnh được AI nhận dạng là biên lai, hóa đơn hay đơn sàn rồi mới đọc số tiền; khoản đọc từ ảnh luôn chờ bạn duyệt. Nói: bấm micro (Chrome, Edge, Safari).</p></div>`+foot;''')
R(r'''  const goiY=["bán 2 áo 300k tiền mặt","khách ck đơn váy 1tr2","mẹ gửi 2tr","e gửi c 280 nha","nhận 500k từ Tuấn","nhập hàng 3 triệu"];''',
  r'''  const goiY=["đơn shopee 2 váy 650k","khách đặt qua web 1tr2","live facebook chốt 5 đơn 2tr","bán hai áo ba trăm nghìn tiền mặt","nhập hàng 3 triệu","mẹ gửi 2tr"];''')

# gui(): trạng thái linh vật
R(r'''  DANG_DOC=false; S.chat=S.chat.filter(m=>!m.tam);
  const ds=ghiNhan(tho);''', r'''  DANG_DOC=false; S.chat=S.chat.filter(m=>!m.tam);
  const ds=ghiNhan(tho);
  { const hoiN=ds.filter(g=>g.tt!=="da_ghi").length; PET.tt=!ds.length?"hoi":hoiN?"hoi":"vui";
    PET.msg=!ds.length?"Mình chưa thấy số tiền nào. Bạn ghi rõ hơn chút nha, ví dụ <i>bán 2 áo 300k</i>.":hoiN?`Ghi xong ${ds.length-hoiN} khoản. Còn <b>${hoiN} khoản</b> mình chưa chắc, bạn chọn giúp mình bên dưới nha.`:`Xong! Mình đã ghi <b>${ds.length} khoản</b> vào sổ.`; }''')
R(r'''  S.chat.push({me:false,t:`<span class="sub">${ic("spark",18)} AI đang đọc tin nhắn…</span>`,tam:true}); render();''',
  r'''  S.chat.push({me:false,t:`<span class="sub">${ic("spark",18)} Bé Sổ đang đọc tin nhắn…</span>`,tam:true}); PET.msg=""; render();''')

# ---------- 7. Đọc ảnh bằng Gemini trước, OCR làm dự phòng ----------
R(r'''async function guiAnh(file){
  if(!file) return; if(file.size>8e6){ toast("Ảnh quá lớn (tối đa 8 MB)"); return; }
  NEWMSG=true; const url=URL.createObjectURL(file);''', r'''function anhBase64(file,max=1600){ return new Promise((ok,loi)=>{ const im=new Image(), u=URL.createObjectURL(file); im.onload=()=>{ const k=Math.min(1,max/Math.max(im.width,im.height)); const c=document.createElement("canvas"); c.width=Math.round(im.width*k); c.height=Math.round(im.height*k); c.getContext("2d").drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); try{ ok({data:c.toDataURL("image/jpeg",.85).split(",")[1],mime:"image/jpeg"}); }catch(e){ loi(e); } }; im.onerror=()=>{ URL.revokeObjectURL(u); loi(new Error("không mở được ảnh")); }; im.src=u; }); }
async function guiAnhAI(file){
  NEWMSG=true; DANG_DOC=true; PET.msg="";
  const nho=await thuNho(file); S.chat.push({me:true,t:(nho?`<img src="${nho}" alt="Ảnh đã gửi" style="max-width:160px;border-radius:10px;display:block;margin-bottom:4px">`:"")+`${ic("cam",20)} ${esc(file.name||"ảnh chụp")}`});
  S.chat.push({me:false,t:`<span class="sub">${ic("spark",18)} Bé Sổ đang xem ảnh: biên lai, hóa đơn hay đơn sàn…</span>`,tam:true}); render();
  try{ const anh=await anhBase64(file); const k=await docBangAI("",HOM_NAY,anh); DANG_DOC=false; S.chat=S.chat.filter(m=>!m.tam);
    const loaiCT=CHUNG_TU[k.chung_tu]||"ảnh"; const ds=ghiNhan(k.ds); ds.forEach(g=>{ if(g.tt!=="da_ghi") S.hoi.push(g.id); });
    log("Nhập liệu (ảnh)",{doc:"ai",chung_tu:k.chung_tu,so_gd:ds.length});
    if(!ds.length){ PET.tt="hoi"; PET.msg=`Ảnh này có vẻ là <b>${loaiCT}</b> nhưng mình không thấy khoản tiền nào cần ghi.`; S.chat.push({me:false,t:`Mình nhận ra đây là <b>${loaiCT}</b>${k.mo_ta_anh?`: ${esc(k.mo_ta_anh)}`:""}. Không thấy khoản tiền nào cần ghi sổ.<div class="sub" style="font-size:.78rem;margin-top:4px">Đọc bằng AI (${esc(k.model||"Gemini")})</div>`}); }
    else { PET.tt="hoi"; PET.msg=`Đây là <b>${loaiCT}</b>. Mình đọc được ${ds.length} khoản, bạn kiểm tra rồi bấm xác nhận nha.`;
      S.chat.push({me:false,t:`Mình nhận ra đây là <b>${loaiCT}</b>${k.mo_ta_anh?`: ${esc(k.mo_ta_anh)}`:""}.<ul style="margin:6px 0 0;padding-left:18px;font-size:.86rem">${ds.map(g=>`<li>${tien(g.so_tien)}: ${esc(g.ly_do||g.mo_ta)}</li>`).join("")}</ul>Khoản đọc từ ảnh luôn chờ bạn xác nhận trước khi vào sổ.<div class="sub" style="font-size:.78rem;margin-top:4px">Đọc bằng AI (${esc(k.model||"Gemini")}, ${((k.ms||0)/1000).toFixed(1)} giây)</div>`,ids:ds.map(g=>g.id)}); }
    luu(); render(); return true;
  }catch(err){ DANG_DOC=false; S.chat=S.chat.filter(m=>!m.tam); S.chat.pop(); console.warn("AI đọc ảnh lỗi, chuyển sang OCR:",err); return false; }
}
async function guiAnh(file){
  if(!file) return; if(file.size>8e6){ toast("Ảnh quá lớn (tối đa 8 MB)"); return; }
  if(await guiAnhAI(file)) return;
  NEWMSG=true; const url=URL.createObjectURL(file);''')

# ---------- 8. Xử lý nút: loại riêng, sửa ở Chờ duyệt, ngưỡng, ảnh doanh nghiệp, 2 lớp ----------
R(r'''  else if(a.goiy){ gui(a.goiy); }''', r'''  else if(a.goiy){ gui(a.goiy); }
  else if(a.act==="themloai"){ THEM_LOAI=!THEM_LOAI; render(); if(THEM_LOAI) setTimeout(()=>document.getElementById("lr_ten")?.focus(),30); }
  else if(a.act==="luuloai"){ const ten=giaTri("lr_ten").trim(), nhom=giaTri("lr_nhom")||"ban_hang"; if(!ten){ toast("Nhập tên loại"); return; }
    S.cfg.loai_rieng=loaiRieng(); if(S.cfg.loai_rieng.some(x=>bodau(x.ten)===bodau(ten))){ toast("Đã có loại này"); return; }
    S.cfg.loai_rieng.push({id:"lr"+Date.now().toString(36),ten,nhom}); THEM_LOAI=false; log("Thêm loại riêng",{ten,nhom}); luu(); render(); toast(`Đã thêm loại "${ten}"`); }
  else if(a.xoaloai){ S.cfg.loai_rieng=loaiRieng().filter(x=>x.id!==a.xoaloai); S.tx.forEach(t=>{ if(t.nhan===a.xoaloai) delete t.nhan; }); log("Xóa loại riêng"); luu(); render(); }
  else if(a.xnr){ const [id,rid]=a.xnr.split(":"); const t=S.tx.find(x=>x.id==id), r=loaiRieng().find(x=>x.id===rid); if(!t||!r) return;
    Object.assign(t,{tt:"da_ghi",tc:1,loai:r.nhom,nhan:r.id}); log("Duyệt giao dịch",{id:t.id,ket_qua:"da_ghi",loai_rieng:r.ten});
    S.chat.push({me:false,t:`Đã ghi khoản ${tien(t.so_tien)} là <b>${esc(r.ten)}</b>.`}); PET.tt="vui"; PET.msg=`Đã ghi vào loại <b>${esc(r.ten)}</b>.`; luu(); render(); }
  else if(a.act==="suagd"){ const id=+a.id; SUA.has(id)?SUA.delete(id):SUA.add(id); render(); }
  else if(a.nguongnhanh){ const el=document.getElementById("c_nguong_rieng"); if(el) el.value=a.nguongnhanh; }
  else if(a.act==="dexuatmoc"){ const d=deXuatMoc(tongQuan(1)); d.m.forEach((m,i)=>{ const el=document.getElementById("moc"+i); if(el) el.value=Math.round(m*100); }); toast(d.ly); }
  else if(a.act==="luunguong"){ const ng=Math.round(+giaTri("c_nguong_rieng")||0); if(ng<NGUONG_MIN){ toast("Ngưỡng tối thiểu 100 triệu đồng"); return; }
    const m=[0,1,2].map(i=>+giaTri("moc"+i)/100).filter(x=>x>=.3&&x<1); if(m.length<1){ toast("Mốc cảnh báo từ 30% đến 99%"); return; }
    S.cfg.nguong_rieng=ng; S.cfg.moc=[...new Set(m)].sort((x,y)=>x-y); apDungCfg(); log("Đặt ngưỡng và mốc cảnh báo",{nguong:ng,moc:S.cfg.moc}); luu(); render(); toast("Đã lưu ngưỡng "+gon(ng)+" và mốc "+S.cfg.moc.map(x=>Math.round(x*100)).join("/")+"%"); }
  else if(a.act==="nguongmd"){ delete S.cfg.nguong_rieng; delete S.cfg.moc; apDungCfg(); luu(); render(); toast("Đã dùng lại ngưỡng mặc định"); }
  else if(a.act==="xoaanh"){ delete S.cfg.anh; luu(); render(); }
  else if(a.act==="luusdt"){ const v=giaTri("c_sdt").replace(/[\s.]/g,""); if(v&&!/^(0|\+84)\d{9}$/.test(v)){ toast("Số điện thoại chưa đúng (10 số, bắt đầu bằng 0)"); return; } S.cfg.sdt=v; log("Cập nhật số điện thoại"); luu(); render(); toast(v?"Đã lưu số điện thoại":"Đã xóa số điện thoại"); }
  else if(a.act==="mfa_bat"){ chay(b,async()=>{ MFA.enroll=await AUTH.mfaBat(); render(); }); }
  else if(a.act==="mfa_xn"){ chay(b,async()=>{ const ma=giaTri("mfa_ma").trim(); if(!/^\d{6}$/.test(ma)) throw new LoiTK("Mã gồm 6 chữ số."); await AUTH.mfaXacNhan(MFA.enroll.id,ma); MFA.enroll=null; await napMFA(); log("Bật bảo mật 2 lớp"); toast("Đã bật bảo mật 2 lớp"); render(); }); }
  else if(a.act==="mfa_huy"){ MFA.enroll=null; render(); }
  else if(a.act==="mfa_tat"){ chay(b,async()=>{ await AUTH.mfaTat(a.id); await napMFA(); log("Tắt bảo mật 2 lớp"); toast("Đã tắt bảo mật 2 lớp"); render(); }); }''')
# Ghi sổ ở Chờ duyệt: đọc loại riêng + kênh
R(r'''  else if(a.ghi){ const t=S.tx.find(x=>x.id==a.ghi); const lo=document.getElementById("lo"+t.id).value;
    if(lo==="khac"){ toast("Hãy chọn loại giao dịch trước khi ghi sổ"); return; }''',
  r'''  else if(a.ghi){ const t=S.tx.find(x=>x.id==a.ghi); let lo=document.getElementById("lo"+t.id).value, nhan;
    if(lo.startsWith("r:")){ const r=loaiRieng().find(x=>x.id===lo.slice(2)); nhan=r&&r.id; lo=r?r.nhom:"khac"; }
    if(lo==="khac"){ SUA.add(t.id); render(); toast("Hãy chọn loại giao dịch trước khi ghi sổ"); return; }
    const ke=document.getElementById("ke"+t.id); if(ke) t.kenh=ke.value; if(nhan) t.nhan=nhan; else delete t.nhan; SUA.delete(t.id);''')
R(r'''  else if(a.xn){ const [id,tt,loai]=a.xn.split(":"); const t=S.tx.find(x=>x.id==id); const cu=t.loai; t.tt=tt; t.tc=1; if(loai) t.loai=loai;''',
  r'''  else if(a.xn){ const [id,tt,loai]=a.xn.split(":"); const t=S.tx.find(x=>x.id==id); const cu=t.loai; t.tt=tt; t.tc=1; if(loai){ t.loai=loai; delete t.nhan; } if(tt==="da_ghi") { PET.tt="vui"; PET.msg=""; }''')

# ---------- 9. Chờ duyệt gọn: thông tin + 3 nút, công cụ sửa ẩn sau nút Sửa ----------
R(r'''  return h+ds.map(t=>{ const g=S.tx.find(x=>x.id===t.trung);
    return `<div class="card"><div class="grid gduyet">
    <div><div style="font-size:1.35rem;font-weight:800">${tien(t.so_tien)}</div>${pill(NGUON[t.nguon],"p-info")}${pill(TT[t.tt],TT_P[t.tt])}<span class="sub" style="font-size:.85rem">${vn(t.ngay)}</span>
     <div class="sub" style="font-size:.88rem;margin-top:4px">${esc(t.mo_ta)}</div>
     ${t.tt==="trung"?`<div class="alert a-warn" style="margin-top:8px;font-size:.86rem">Nghi trùng với GD${String(t.trung).padStart(5,"0")}: ${esc(g?g.mo_ta:"")}</div>`:`<div class="sub" style="font-size:.82rem;margin-top:6px">Độ tin cậy khi đọc: ${(t.tc*100).toFixed(0)}%</div>`}</div>
    <div><label for="st${t.id}">Số tiền</label><input id="st${t.id}" type="number" step="1000" value="${t.so_tien}"><label for="ng${t.id}" style="margin-top:6px">Ngày</label><input id="ng${t.id}" type="date" value="${t.ngay}"></div>
    <div><label for="lo${t.id}">Loại</label><select id="lo${t.id}">${Object.entries(LOAI).map(([k,v])=>`<option value="${k}" ${k===t.loai?"selected":""}>${v}</option>`).join("")}</select></div>
    <div style="display:flex;flex-direction:column;gap:6px"><button class="btn pri" data-ghi="${t.id}">Ghi sổ</button><button class="btn" data-xn="${t.id}:bo_qua">${t.tt==="trung"?"Trùng, bỏ":"Bỏ qua"}</button></div></div></div>`; }).join("")+foot;''',
  r'''  return h+ds.map(t=>{ const g=S.tx.find(x=>x.id===t.trung), mo=SUA.has(t.id), ke=kenhCua(t);
    return `<div class="card duyet ${mo?"mo":""}"><div class="dtop">
    <div class="dinfo"><div class="dso">${tien(t.so_tien)}</div><div>${t.loai!=="khac"?pill((tenNhan(t)||LOAI[t.loai])+" (đoán)",LOAI_P[t.loai]):pill("Chưa rõ loại","p-vio")}${t.loai==="ban_hang"&&ke!=="khac"?pill(KENH[ke],"p-info"):""}${pill(NGUON[t.nguon]||t.nguon,"p-mute")}<span class="sub" style="font-size:.85rem">${vn(t.ngay)} · AI chắc ${(t.tc*100).toFixed(0)}%</span></div>
     <div class="sub" style="font-size:.88rem;margin-top:4px">${esc(t.mo_ta)}</div>${t.ly_do?`<div class="sub" style="font-size:.8rem;margin-top:2px">AI hiểu: ${esc(t.ly_do)}</div>`:""}
     ${t.tt==="trung"?`<div class="alert a-warn" style="margin-top:8px;font-size:.86rem">Nghi trùng với GD${String(t.trung).padStart(5,"0")}: ${esc(g?g.mo_ta:"")}</div>`:""}</div>
    <div class="dbtn"><button class="btn pri" data-ghi="${t.id}">${ic("check",18)}Ghi sổ</button><button class="btn ${mo?"on":""}" data-act="suagd" data-id="${t.id}" aria-expanded="${mo}">${ic("sliders",18)}${mo?"Thu gọn":"Sửa"}</button><button class="btn" data-xn="${t.id}:bo_qua">${t.tt==="trung"?"Trùng, bỏ":"Bỏ qua"}</button></div></div>
    <div class="dsua" ${mo?"":"hidden"}><div class="fld"><label for="st${t.id}">Số tiền</label><input id="st${t.id}" type="number" step="1000" value="${t.so_tien}"></div><div class="fld"><label for="ng${t.id}">Ngày</label><input id="ng${t.id}" type="date" value="${t.ngay}"></div>
     <div class="fld"><label for="lo${t.id}">Loại</label><select id="lo${t.id}">${Object.entries(LOAI).map(([k,v])=>`<option value="${k}" ${k===t.loai&&!t.nhan?"selected":""}>${v}</option>`).join("")}${loaiRieng().map(r=>`<option value="r:${r.id}" ${t.nhan===r.id?"selected":""}>${esc(r.ten)} (${LOAI[r.nhom]})</option>`).join("")}</select></div>
     <div class="fld"><label for="ke${t.id}">Kênh bán</label><select id="ke${t.id}">${Object.entries(KENH).map(([k,v])=>`<option value="${k}" ${k===ke?"selected":""}>${v}</option>`).join("")}</select></div></div></div>`; }).join("")+foot;''')
R(r'''let KY="ca-nam", TAB_SO="s1a";''', r'''let KY="ca-nam", TAB_SO="s1a"; const SUA=new Set();''')

# ---------- 10. Cài đặt: ảnh + tên doanh nghiệp, ngưỡng & mốc, loại riêng, bảo mật 2 lớp ----------
R(r'''  <div class="grid g2"><div class="card"><h3>Hồ sơ</h3><label for="ten">Tên hộ / cá nhân kinh doanh</label><input id="ten" type="text" value="${esc(S.cfg.ten)}">
   <p class="sub" style="font-size:.84rem">Email đăng nhập: <b>${esc(ME.email)}</b></p><button class="btn pri" data-act="luucd">Lưu hồ sơ</button></div>''',
  r'''  <div class="grid g2"><div class="card"><h3>Hồ sơ doanh nghiệp</h3><div class="row" style="gap:14px;flex-wrap:nowrap;align-items:center;margin-bottom:10px"><span class="avlon">${avatarHtml()}</span><div><label class="btn sm" style="margin:0;cursor:pointer;display:inline-flex">${ic("cam",18)}Đổi ảnh<input type="file" id="anhdn" accept="image/*" hidden></label>${S.cfg.anh?` <button class="btn sm ghost" data-act="xoaanh">Xóa ảnh</button>`:""}<div class="sub" style="font-size:.76rem;margin-top:4px">Ảnh hiện ở thanh bên thay cho logo. Ảnh được thu nhỏ và lưu cùng sổ.</div></div></div>
   <label for="ten">Tên doanh nghiệp / hộ kinh doanh</label><input id="ten" type="text" value="${esc(S.cfg.ten)}">
   <p class="sub" style="font-size:.84rem">Email đăng nhập: <b>${esc(ME.email)}</b></p><button class="btn pri" data-act="luucd">Lưu hồ sơ</button></div>''')
R(r'''  <div class="card"><h3>Đổi mật khẩu</h3>''', r'''  <div class="grid g2">${nguongCard()}${loaiRiengCard()}</div>
  ${baoMatCard()}
  <div class="card"><h3>Đổi mật khẩu</h3>''')
R(r'''function pCaiDat(){''', r'''function avatarHtml(){ const ten=(S&&S.cfg&&S.cfg.ten)||(ME&&ME.ten_ho)||"?"; return S&&S.cfg&&S.cfg.anh?`<img src="${S.cfg.anh}" alt="Ảnh doanh nghiệp">`:`<b>${esc(ten.trim().split(/\s+/).slice(-2).map(w=>w[0]||"").join("").toUpperCase()||"?")}</b>`; }
function nguongCard(){ const c=ME.cfg, ng=S.cfg.nguong_rieng||S.cfg.nguong||c.nguong, m=mocCB(), dx=deXuatMoc(tongQuan(1));
  return `<div class="card"><h3>${ic("trend",24)}Ngưỡng doanh thu & mốc cảnh báo</h3>
   <label for="c_nguong_rieng">Ngưỡng theo dõi (đồng/năm, từ 100 triệu trở lên)</label><input id="c_nguong_rieng" type="number" min="${NGUONG_MIN}" step="10000000" value="${ng}">
   <div class="row" style="gap:6px;margin:6px 0 10px;flex-wrap:wrap">${[1e8,3e8,5e8,1e9,2e9,3e9].map(v=>`<button class="btn sm" data-nguongnhanh="${v}">${gon(v)}</button>`).join("")}</div>
   <label>Ba mốc cảnh báo (% ngưỡng)</label><div class="grid g3" style="gap:8px">${[0,1,2].map(i=>`<div class="fld"><input id="moc${i}" type="number" min="30" max="99" step="5" value="${m[i]?Math.round(m[i]*100):""}" aria-label="${TEN_MOC[i]}"><span class="sub" style="font-size:.74rem">${TEN_MOC[i]}</span></div>`).join("")}</div>
   <div class="alert a-info" style="margin:8px 0;font-size:.82rem">${ic("spark",22)}<span><b>Đề xuất theo doanh thu của bạn: ${dx.m.map(x=>Math.round(x*100)).join(" / ")}%.</b> ${dx.ly}</span></div>
   <div class="row" style="gap:8px"><button class="btn pri" data-act="luunguong">Lưu ngưỡng và mốc</button><button class="btn" data-act="dexuatmoc">Dùng đề xuất</button>${S.cfg.nguong_rieng?`<button class="btn ghost" data-act="nguongmd">Về mặc định (${gon(c.nguong)})</button>`:""}</div>
   <p class="sub" style="font-size:.76rem;margin:8px 0 0">Ngưỡng mặc định do quản trị viên đặt: ${gon(c.nguong)}. Ngưỡng tự đặt chỉ dùng để theo dõi và cảnh báo trong ứng dụng, không thay quy định thuế.</p></div>`; }
function loaiRiengCard(){ const lr=loaiRieng();
  return `<div class="card"><h3>${ic("box",24)}Loại doanh thu / chi phí riêng</h3><p class="sub" style="font-size:.84rem">Thêm loại ngoài các loại cố định. Trợ lý AI sẽ dùng các loại này khi đọc tin nhắn.</p>
   ${lr.length?lr.map(r=>`<div class="tx"><span><b>${esc(r.ten)}</b> ${pill(LOAI[r.nhom],LOAI_P[r.nhom])}</span><button class="btn sm ghost" data-xoaloai="${r.id}" aria-label="Xóa loại ${esc(r.ten)}">Xóa</button></div>`).join(""):`<p class="sub" style="font-size:.84rem">Chưa có loại riêng.</p>`}
   ${THEM_LOAI?themLoaiHtml():`<button class="btn" data-act="themloai" style="margin-top:8px">＋ Thêm loại</button>`}</div>`; }
let MFA={ds:null,enroll:null,loi:""};
async function napMFA(){ try{ MFA.ds=await AUTH.mfaDs(); MFA.loi=""; }catch(e){ MFA.ds=[]; MFA.loi=e.message||String(e); } }
function baoMatCard(){ const bat=(MFA.ds||[]).find(f=>f.status==="verified");
  let tt;
  if(LA_DEMO) tt=`<p class="sub" style="font-size:.84rem">Bản dùng thử không có máy chủ xác thực. Bảo mật 2 lớp chạy trên bản chính (đăng nhập bằng tài khoản thật).</p>`;
  else if(MFA.ds===null){ napMFA().then(()=>{ if(location.hash==="#cai-dat") render(); }); tt=`<p class="sub">Đang kiểm tra…</p>`; }
  else if(MFA.enroll) tt=`<div class="mfaqr"><img src="${MFA.enroll.totp.qr_code}" alt="Mã QR để thêm vào ứng dụng xác thực" width="168" height="168"><div><ol class="sub" style="font-size:.84rem;padding-left:18px;margin:0 0 8px"><li>Mở Google Authenticator, Microsoft Authenticator hoặc ứng dụng xác thực bất kỳ.</li><li>Quét mã QR (hoặc nhập khóa <code>${esc(MFA.enroll.totp.secret)}</code>).</li><li>Nhập mã 6 số ứng dụng hiện ra.</li></ol>
     <div class="row" style="gap:8px;flex-wrap:nowrap"><input id="mfa_ma" class="otp" inputmode="numeric" maxlength="6" placeholder="••••••" style="max-width:180px"><button class="btn pri" data-act="mfa_xn">Xác nhận</button><button class="btn ghost" data-act="mfa_huy">Hủy</button></div></div></div>`;
  else if(bat) tt=`<div class="alert a-ok" style="font-size:.86rem">${ic("lock",24)}<span><b>Đang bật.</b> Mỗi lần đăng nhập cần thêm mã 6 số từ ứng dụng xác thực.</span></div><button class="btn" data-act="mfa_tat" data-id="${bat.id}">Tắt bảo mật 2 lớp</button>`;
  else tt=`<p class="sub" style="font-size:.84rem">Thêm lớp thứ hai: ngoài mật khẩu, cần mã 6 số đổi mỗi 30 giây trên điện thoại của bạn. Kẻ gian lấy được mật khẩu vẫn không vào được sổ.</p><button class="btn pri" data-act="mfa_bat">${ic("lock",20)}Bật bảo mật 2 lớp</button>${MFA.loi?`<div class="sub" style="font-size:.78rem;color:var(--bad);margin-top:6px">${esc(MFA.loi)}</div>`:""}`;
  return `<div class="card"><h3>${ic("lock",24)}Bảo mật 2 lớp</h3><div class="grid g2" style="align-items:start"><div>${tt}</div>
   <div><label for="c_sdt">Số điện thoại</label><div class="row" style="gap:8px;flex-wrap:nowrap"><input id="c_sdt" type="tel" inputmode="tel" autocomplete="tel" placeholder="09xx xxx xxx" value="${esc(S.cfg.sdt||"")}"><button class="btn" data-act="luusdt">Lưu</button></div>
   <p class="sub" style="font-size:.76rem;margin:6px 0 0">Dùng để liên hệ và hỗ trợ khôi phục tài khoản. Gửi mã qua SMS cần nối dịch vụ SMS trả phí (Supabase Phone MFA + Twilio/eSMS); hiện lớp thứ hai dùng ứng dụng xác thực, miễn phí.</p></div></div></div>`; }
function pCaiDat(){''')
R(r'''  else if(a.act==="luucd"){ S.cfg.ten=document.getElementById("ten").value.trim();''', r'''  else if(a.act==="luucd"){ S.cfg.ten=document.getElementById("ten").value.trim()||S.cfg.ten;''')
# Đổi ảnh doanh nghiệp
R(r'''  if(e.target.id==="khoiphuc"){''', r'''  if(e.target.id==="anhdn"){ const f=e.target.files[0]; if(!f) return; const im=new Image(), u=URL.createObjectURL(f); im.onload=()=>{ const n=128, c=document.createElement("canvas"); c.width=c.height=n; const k=Math.max(n/im.width,n/im.height), w=im.width*k, h=im.height*k; c.getContext("2d").drawImage(im,(n-w)/2,(n-h)/2,w,h); URL.revokeObjectURL(u); S.cfg.anh=c.toDataURL("image/jpeg",.85); log("Đổi ảnh doanh nghiệp"); luu(); render(); toast("Đã đổi ảnh"); }; im.onerror=()=>toast("Không mở được ảnh này"); im.src=u; }
  if(e.target.id==="khoiphuc"){''')

# ---------- 11. Thanh bên theo doanh nghiệp, bỏ link quản trị ----------
R(r'''<aside><div class="brand"><i class="logo"><img src="assets/logo-mark.webp" alt="Logo đội FFAI"></i><span>Sổ Sách AI<small>by FFAI</small></span></div>''',
  r'''<aside>${APP==="admin"?`<div class="brand dn"><i class="av">${ic("shield",26)}</i><span>Quản trị hệ thống<small>${esc(ME.email)}</small></span></div>`:`<a class="brand dn" href="#cai-dat" title="Hồ sơ doanh nghiệp"><i class="av">${avatarHtml()}</i><span>${esc(S.cfg.ten||ME.ten_ho||"Doanh nghiệp của bạn")}<small>${esc(ME.email)}</small></span></a>`}''')
R(r'''   <div class="sidebox"><span class="row" style="flex-wrap:nowrap;gap:8px">${APP==="admin"?ic("shield",24)+"Quản trị hệ thống":ic("store",24)+esc(S.cfg.ten||ME.ten_ho||"Hộ kinh doanh")}</span><div class="sub" style="font-size:.74rem;margin-top:4px;overflow-wrap:anywhere">${esc(ME.email)}</div></div>
   ${APP==="user"?`<div class="sidebox" style="margin-top:6px">''', r'''   ${APP==="user"?`<div class="sidebox">''')
R(r'''<button class="sidebtn" data-act="logout">${ic("out",20,"inl")}Đăng xuất</button>${APP==="user"?`<a class="sidelink" href="admin.html">Trang quản trị →</a>`:`<a class="sidelink" href="./">← Trang người bán</a>`}</aside>''',
  r'''<button class="sidebtn" data-act="logout">${ic("out",20,"inl")}Đăng xuất</button><div class="sidefoot">Sổ Sách AI</div></aside>''')
# Trang đăng nhập: không còn liên kết chéo giữa trang người bán và trang quản trị
R(r'''   <div>${hopThuHtml()}${qt?`<div class="card"><a href="./" class="btn" style="text-decoration:none">${ic("store",20)}Về trang người bán</a></div>`:`<div class="card"><p class="sub" style="font-size:.84rem;margin:0 0 8px">Bạn là quản trị viên?</p><a href="admin.html" class="btn" style="text-decoration:none">${ic("shield",20)}Mở trang quản trị</a></div>`}''',
  r'''   <div>${hopThuHtml()}''')

# ---------- 12. Đăng nhập có bước 2 lớp + sửa lỗi đăng ký trùng email ----------
R(r'''  async dangKy({email,mk,ten}){ const {error}=await SB.auth.signUp({email,password:mk,options:{data:{ten_ho:ten}}}); if(error) throw this.loi(error); },''',
  r'''  async dangKy({email,mk,ten}){ const {data,error}=await SB.auth.signUp({email,password:mk,options:{data:{ten_ho:ten}}}); if(error) throw this.loi(error);
    // Supabase cố ý không báo lỗi khi email đã có tài khoản (chống dò email) mà trả user không có identities.
    if(data&&data.user&&Array.isArray(data.user.identities)&&data.user.identities.length===0) throw new LoiTK("Email này đã có tài khoản. Hãy đăng nhập hoặc dùng Quên mật khẩu."); },
  async can2Lop(){ try{ const {data}=await SB.auth.mfa.getAuthenticatorAssuranceLevel(); return !!(data&&data.nextLevel==="aal2"&&data.currentLevel!=="aal2"); }catch(e){ return false; } },
  async xac2Lop(ma){ const {data:f,error:e1}=await SB.auth.mfa.listFactors(); if(e1) throw this.loi(e1); const fa=(f.totp||[]).find(x=>x.status==="verified"); if(!fa) throw new LoiTK("Tài khoản chưa có ứng dụng xác thực.");
    const {error}=await SB.auth.mfa.challengeAndVerify({factorId:fa.id,code:String(ma).trim()}); if(error) throw new LoiTK("Mã xác thực không đúng hoặc đã hết hạn.");
    const {data:u}=await SB.auth.getUser(); return this.sauDangNhap(u.user); },
  async mfaDs(){ const {data,error}=await SB.auth.mfa.listFactors(); if(error) throw this.loi(error); return data.all||data.totp||[]; },
  async mfaBat(){ const ds=await this.mfaDs(); for(const f of ds.filter(x=>x.status!=="verified")) await SB.auth.mfa.unenroll({factorId:f.id});
    const {data,error}=await SB.auth.mfa.enroll({factorType:"totp",friendlyName:"Sổ Sách AI "+new Date().toISOString().slice(0,16)}); if(error) throw this.loi(error); return data; },
  async mfaXacNhan(id,ma){ const {error}=await SB.auth.mfa.challengeAndVerify({factorId:id,code:ma}); if(error) throw new LoiTK("Mã chưa đúng. Kiểm tra giờ trên điện thoại rồi thử mã mới."); },
  async mfaTat(id){ const {error}=await SB.auth.mfa.unenroll({factorId:id}); if(error) throw this.loi(error); },''')
R(r'''  async dangNhap(email,mk){ const {data,error}=await SB.auth.signInWithPassword({email,password:mk}); if(error) throw this.loi(error); return this.sauDangNhap(data.user); },''',
  r'''  async dangNhap(email,mk){ const {data,error}=await SB.auth.signInWithPassword({email,password:mk}); if(error) throw this.loi(error); if(await this.can2Lop()) return {can2lop:true}; return this.sauDangNhap(data.user); },''')
R(r'''    const {data}=await SB.auth.getSession(); if(!data.session) return null;''',
  r'''    const {data}=await SB.auth.getSession(); if(!data.session) return null;
    if(await this.can2Lop()){ AV.mode="2lop"; AV.email=data.session.user.email||""; return null; }''')
R(r'''      const me=await AUTH.dangNhap(email,mk); await vaoHeThong(me,"Chào "+(me.ten_ho||me.email)); }); return true; }''',
  r'''      const me=await AUTH.dangNhap(email,mk); if(me&&me.can2lop){ AV.mode="2lop"; render(); bao("Nhập mã 6 số từ ứng dụng xác thực để hoàn tất đăng nhập.","ok"); return; } await vaoHeThong(me,"Chào "+(me.ten_ho||me.email)); }); return true; }
  if(a.act==="a_2lop"){ chay(b,async()=>{ const ma=giaTri("a_ma").trim(); if(!/^\d{6}$/.test(ma)) throw new LoiTK("Mã gồm 6 chữ số."); const me=await AUTH.xac2Lop(ma); await vaoHeThong(me,"Chào "+(me.ten_ho||me.email)); }); return true; }
  if(a.act==="a_2lop_thoat"){ (async()=>{ try{ await AUTH.dangXuat(); }catch(e){} AV.mode="dang-nhap"; render(); })(); return true; }''')
R(r'''  if(m==="quen") f=''', r'''  if(m==="2lop") f=`<p class="sub">Tài khoản <b>${em}</b> đã bật bảo mật 2 lớp. Mở ứng dụng xác thực trên điện thoại và nhập mã 6 số đang hiện.</p>
    ${oNhap("a_ma","Mã xác thực","text",'inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" class="otp"')}
    <button class="btn pri wide" data-act="a_2lop">${ic("lock",20)}Xác nhận</button><div class="alinks"><a href="#" data-act="a_2lop_thoat">Đăng nhập tài khoản khác</a></div>`;
  if(m==="quen") f=''')
R(r'''"dat-lai":"Đặt mật khẩu mới"}[m];''', r'''"dat-lai":"Đặt mật khẩu mới","2lop":"Bảo mật 2 lớp"}[m];''')
# DEMO cần các hàm 2 lớp để không lỗi
R(r'''<div class="who">${m.me?"Bạn":"Trợ lý"}</div>''', r'''<div class="who">${m.me?"Bạn":"Bé Sổ"}</div>''')
R(r'''const DEMO = {''',r'''const DEMO = {
  async mfaDs(){ return []; }, async mfaBat(){ throw new LoiTK("Bản dùng thử không hỗ trợ."); }, async mfaXacNhan(){}, async mfaTat(){},''')

open(p, 'w', encoding='utf-8').write(s)

# ---------- CSS ----------
CSS = r'''
/* ===== Đợt 22/11: thanh bên doanh nghiệp, linh vật Bé Sổ, Chờ duyệt gọn, kênh bán ===== */
.brand.dn{text-decoration:none;color:var(--fg);align-items:center}
.brand.dn span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;font-size:1rem}
.brand.dn small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.brand i.av{width:44px;height:44px;flex:0 0 44px;border-radius:15px;overflow:hidden;color:#fff;font-size:1rem}
.brand i.av img,.avlon img{width:100%;height:100%;object-fit:cover;display:block}
.avlon{width:72px;height:72px;flex:0 0 72px;border-radius:22px;overflow:hidden;display:grid;place-items:center;font-size:1.5rem;color:#fff;background:linear-gradient(145deg,#B9AFFF,#8B7CF6);box-shadow:0 10px 22px -12px rgba(124,108,240,.9)}
.sidefoot{text-align:center;font-size:.7rem;color:var(--muted);margin-top:6px;letter-spacing:.04em}
.pethero{display:flex;gap:16px;align-items:center;padding:14px 18px;margin-bottom:14px}
.pet{width:108px;height:108px;flex:0 0 108px}
.pet svg{width:100%;height:100%;overflow:visible}
.pet .than{transform-origin:60px 104px;animation:petNoi 3.2s ease-in-out infinite}
.pet .bong{transform-origin:60px 112px;animation:petBong 3.2s ease-in-out infinite}
.pet .mo{transform-origin:60px 50px;animation:petChop 4.5s infinite}
.pet .cuoi,.pet .hoi,.pet .cham{opacity:0;transition:opacity .25s}
.pet .sao{transform-origin:60px 4px;animation:petSao 2.4s ease-in-out infinite}
.pet.vui .mo{opacity:0}.pet.vui .cuoi{opacity:1}.pet.vui .than{animation:petNhay .7s cubic-bezier(.34,1.56,.64,1) 2,petNoi 3.2s ease-in-out 1.4s infinite}
.pet.vui .mieng{d:path("M50 62q10 10 20 0")}
.pet.hoi .hoi{opacity:1}.pet.hoi .than{animation:petNghieng 2.6s ease-in-out infinite}
.pet.nghi .cham{opacity:1}.pet.nghi .cham circle{animation:petCham 1.2s ease-in-out infinite}.pet.nghi .cham circle:nth-child(2){animation-delay:.2s}.pet.nghi .cham circle:nth-child(3){animation-delay:.4s}
.pet.nghi .mo{transform:translate(3px,-3px);animation:none}.pet.nghi .than{animation:petLac 1.6s ease-in-out infinite}
@keyframes petNoi{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes petBong{0%,100%{transform:scaleX(1);opacity:.16}50%{transform:scaleX(.85);opacity:.1}}
@keyframes petChop{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes petSao{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(1.25) rotate(20deg)}}
@keyframes petNhay{0%{transform:translateY(0) scale(1)}40%{transform:translateY(-16px) scale(1.04,.96)}100%{transform:translateY(0) scale(1)}}
@keyframes petNghieng{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
@keyframes petLac{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg) translateY(-3px)}}
@keyframes petCham{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}
.petnoi{flex:1;min-width:0;display:flex;flex-direction:column;gap:10px}
.bubble{position:relative;background:var(--glass-hi);border:1px solid var(--line);border-radius:20px 20px 20px 6px;padding:10px 14px;font-size:.95rem;line-height:1.45}
.bubble b{display:block;font-size:.74rem;color:var(--brand,#7C6CF0);margin-bottom:2px;letter-spacing:.03em}
.petstat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.chatcard .chat{height:min(56vh,520px)}
.goiy{display:flex;gap:6px;overflow-x:auto;padding:10px 2px 2px;scrollbar-width:thin}
.goiy .btn{flex:0 0 auto}
.btn.themloai{color:var(--brand,#7C6CF0);font-weight:700}
.btn.lr{border-style:dashed}
.themloaibox{margin-top:10px;padding:12px 14px;border-radius:18px;background:var(--glass-2);border:1px dashed var(--line);display:flex;flex-direction:column;gap:2px}
.card.duyet{padding:14px 18px}
.duyet .dtop{display:flex;gap:14px;align-items:flex-start;justify-content:space-between}
.duyet .dinfo{min-width:0;flex:1}
.duyet .dso{font-size:1.35rem;font-weight:800;margin-bottom:4px}
.duyet .dbtn{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;flex:0 0 auto}
.duyet .dbtn .btn.on{border-color:var(--brand-2)}
.duyet .dsua{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:12px;padding-top:12px;border-top:1px dashed var(--line);animation:msgIn .3s ease both}
.duyet .dsua[hidden]{display:none}
.kenhbar{display:flex;height:12px;border-radius:999px;overflow:hidden;background:var(--hair);margin:4px 0 10px}
.kenhbar i{display:block;height:100%}
.kenhrow{display:grid;grid-template-columns:12px minmax(0,1fr) auto;gap:10px;align-items:start;padding:7px 0;border-bottom:1px solid var(--line)}
.kenhrow:last-of-type{border-bottom:0}
.kenhrow .dot{width:12px;height:12px;border-radius:4px;margin-top:4px}
.kenhrow .n{text-align:right}
.mfaqr{display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap}
.mfaqr img{background:#fff;border-radius:14px;padding:6px}
.g3{grid-template-columns:repeat(3,minmax(0,1fr))}
input[type=tel]{background:var(--glass-hi);border:1px solid var(--line);border-radius:16px;padding:9px 12px;width:100%}
@media (max-width:900px){.brand.dn span{display:none}.sidefoot{display:none}.duyet .dsua{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.pethero{flex-direction:column;text-align:left;align-items:stretch}.pet{width:84px;height:84px;flex-basis:84px;align-self:center}.duyet .dtop{flex-direction:column}.chatcard .chatin{flex-wrap:wrap;border-radius:22px;padding:6px}.chatcard .chatin::before{display:none}.chatcard .chatin textarea{flex:1 1 100%;padding:9px 10px}.chatcard .chatin .btn.pri{margin-left:auto}.duyet .dbtn{justify-content:flex-start}.petstat .mini b{font-size:.9rem}}
@media (prefers-reduced-motion:reduce){.pet *{animation:none!important}}
'''
if css is not None:
    open(css_p, 'w', encoding='utf-8').write(css.rstrip() + '\n' + CSS)
else:
    s2 = open(p, encoding='utf-8').read()
    assert s2.count('</style>') >= 1
    i = s2.index('</style>')
    s2 = s2[:i] + CSS + s2[i:]
    open(p, 'w', encoding='utf-8').write(s2)
print('OK', p)
