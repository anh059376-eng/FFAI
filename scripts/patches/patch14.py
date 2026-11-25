# patch14.py · Nhận biến động số dư THẬT qua webhook SePay (hàm Supabase sepay-webhook + bảng sepay_gd/sepay_khoa).
# Áp SAU patch13.  Dùng: python3 patch14.py app.js app.css
import sys
p, css_p = sys.argv[1], sys.argv[2]
s = open(p, encoding='utf-8').read()
def R(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, f'{p}: tìm thấy {c} lần (cần {n}): {a[:90]!r}'
    s = s.replace(a, b)

R('const knSrc=k=>[...NH', 'const knSrc=k=>k==="sepay"?["sepay","SePay","#2667FF","nh"]:[...NH')
R('const MONO={vcb:"VCB",', 'const MONO={sepay:"SE",vcb:"VCB",')

SP_CODE = r'''// ===== SePay: biến động số dư thật qua webhook (patch14) =====
const SP_URL=(CFG_SB.supabaseUrl||"https://sekmuvyznfufkqwkxtte.supabase.co")+"/functions/v1/sepay-webhook";
let SP={khoa:"",hien:false,dang:false,loi:"",napK:0,demoQ:[],demoId:0,hen:null};
const SP_MAU=[["NGUYEN THI HOA chuyen tien don ao 2 cai","in",450000],["TRAN MINH TUAN CK thanh toan don hang","in",320000],["SHOPEE thanh toan doanh thu dot 3","in",1850000],
 ["Chi tra tien nhap hang xuong may","out",900000],["LE THU TRANG hoan tien tra hang","out",180000],["PHAM VAN NAM chuyen tien","in",250000]];
function spGiaLap(){ const i=SP.demoId++, m=SP_MAU[i%SP_MAU.length], d=new Date(), z=n=>String(n).padStart(2,"0"), id=(Date.now()%1e8)*10+i%10;
  SP.demoQ.push({id,du_lieu:{id,gateway:"Vietcombank",transactionDate:`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())} ${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`,
   accountNumber:"8888",content:m[0],description:m[0],transferType:m[1],transferAmount:m[2],referenceCode:"FT"+id,code:null}}); }
const SPAPI={
  async khoa(moi){ if(LA_DEMO){ const v=S.kn.sepay=S.kn.sepay||{}; if(!v.demoKhoa||moi) v.demoKhoa="ssai_demo_"+Math.random().toString(36).slice(2,14)+Math.random().toString(36).slice(2,10); return v.demoKhoa; }
    const {data,error}=await SB.rpc("tao_khoa_sepay",{lam_moi:!!moi}); if(error) throw error; return data; },
  async lay(){ if(LA_DEMO){ const q=SP.demoQ; SP.demoQ=[]; return q; }
    const {data,error}=await SB.from("sepay_gd").select("id,du_lieu").eq("user_id",ME.id).eq("da_nhan",false).order("nhan_luc").limit(200); if(error) throw error; return data||[]; },
  async danhDau(ids){ if(LA_DEMO||!ids.length) return; const {error}=await SB.from("sepay_gd").update({da_nhan:true}).in("id",ids); if(error) throw error; },
  async luuNgay(){ if(LA_DEMO){ luu(); return; } const {error}=await SB.from("so_lieu").upsert({user_id:ME.id,data:JSON.parse(JSON.stringify(S)),cap_nhat:new Date().toISOString()}); if(error) throw error; } };
function gdTuSePay(p){ const chi=p.transferType==="out", x=Math.abs(+p.transferAmount||0), mo=String(p.content||p.description||"").trim();
  const g={ngay:ngayVN(p.transactionDate),so_tien:x,nguon:"sao_ke",mo_ta:`${p.gateway||"Ngân hàng"} · ${mo||"(không có nội dung)"}`.slice(0,200),phi:0,thue:0,ma:"sepay:"+p.id};
  if(LA_HOAN(mo)){ g.loai="ban_hang"; g.so_tien=-x; g.tc=.9; }
  else { const sanK=SAN.find(z=>bodau(mo).includes(bodau(z[1]).split(" ")[0])); if(sanK&&!chi){ g.ds=sanK[0]; }
    else { const [l,tc]=phanLoai(mo); g.loai=chi?(l==="khac"?"nhap_hang":l):l; g.tc=chi?(l==="nhap_hang"?tc:Math.min(tc,.75)):(S.kn.sepay?.mucdich==="lan"&&l!=="nhap_hang"?Math.min(tc,.6):tc); } }
  return g; }
async function nhanSePay(im){ if(SP.dang||!S||APP!=="user"||!S.kn?.sepay?.on) return 0; SP.dang=true;
  try{ const rows=await SPAPI.lay(); SP.loi="";
    if(!rows.length){ if(!im) toast("Chưa có giao dịch mới từ SePay"); return 0; }
    const ds=rows.map(r=>gdTuSePay(r.du_lieu)).filter((g,i,arr)=>!S.tx.some(t=>t.ma===g.ma)&&arr.findIndex(x=>x.ma===g.ma)===i);
    const tx=ds.length?ghiNhanKN(ds):[], kq={da_ghi:0,cho_duyet:0,trung:0,bo_qua:0}; tx.forEach(g=>kq[g.tt]++);
    const kn=S.kn.sepay; kn.last=nowStr(); kn.lastTs=Date.now(); kn.n=(kn.n||0)+tx.length;
    if(tx.length){ S.dongbo.unshift({t:kn.last,k:"sepay",n:tx.length,...kq}); S.dongbo=S.dongbo.slice(0,60); log("Nhận SePay",{so_gd:tx.length}); }
    await SPAPI.luuNgay(); await SPAPI.danhDau(rows.map(r=>r.id));
    toast(tx.length?`SePay: ${tx.length} giao dịch mới · ${kq.da_ghi} tự ghi · ${kq.cho_duyet+kq.trung} chờ duyệt${kq.bo_qua?` · ${kq.bo_qua} tiền sàn về`:""}`:"Các giao dịch này đã có trong sổ");
    return tx.length;
  }catch(e){ SP.loi="Không lấy được từ SePay: "+(e.message||e); if(!im) toast(SP.loi); return 0; }
  finally{ SP.dang=false; if(!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"")) render(); } }
function spNapKhoa(){ if(!S?.kn?.sepay?.on||SP.khoa||SP.napK) return; SP.napK=1; SPAPI.khoa(false).then(k=>{ SP.khoa=k; render(); }).catch(e=>{ SP.loi="Không tải được khóa: "+(e.message||e); SP.napK=0; }); }
function spTuDong(){ clearInterval(SP.hen); SP.khoa=""; SP.napK=0; spNapKhoa(); SP.hen=setInterval(()=>{ if(document.visibilityState==="visible") nhanSePay(true); },60000); setTimeout(()=>nhanSePay(true),1200); }
function spCard(){ const v=S.kn.sepay||{}, on=!!v.on; if(on) setTimeout(spNapKhoa,0);
  const buoc=`<ol class="sub spbuoc"><li>Đăng ký miễn phí ở <a href="https://my.sepay.vn/register" target="_blank" rel="noopener">my.sepay.vn</a>, liên kết tài khoản ngân hàng nhận tiền bán hàng.</li>
   <li>Vào <b>Webhooks</b>, bấm <b>Thêm webhook</b>, chọn sự kiện <b>Có tiền vào</b> (thêm tiền ra nếu ngân hàng hỗ trợ).</li>
   <li>Dán <b>URL webhook</b> ở trên. Kiểu chứng thực chọn <b>API Key</b>, dán <b>Khóa</b> ở trên. Bật <b>Tự động gửi lại khi server trả lỗi</b>.</li>
   <li>Bấm <b>Gửi thử</b> trong SePay, rồi bấm <b>Lấy giao dịch mới</b> ở đây.</li></ol>`;
  return `<div class="card spcard"><div class="row" style="justify-content:space-between;flex-wrap:nowrap;align-items:flex-start"><div class="row" style="flex-wrap:nowrap">${mono("sepay",46)}<div><b>Biến động số dư thật qua SePay</b><div class="sub" style="font-size:.82rem">Dùng cho mọi ngân hàng SePay hỗ trợ · gói miễn phí 50 giao dịch tiền vào mỗi tháng</div></div></div>${on?pill("Đang nhận","p-ok"):pill("Chưa bật","p-mute")}</div>
  ${on?`<div class="spkv"><span class="l">URL webhook</span><div class="spcopy"><code>${esc(SP_URL)}</code><button class="btn sm" data-spcopy="url">Chép</button></div>
   <span class="l">Kiểu chứng thực</span><div><code>API Key</code></div>
   <span class="l">Khóa (API Key)</span><div class="spcopy"><code>${SP.khoa?(SP.hien?esc(SP.khoa):"••••••••••"+esc(SP.khoa.slice(-4))):"Đang tải…"}</code><button class="btn sm" data-act="sphien">${SP.hien?"Ẩn":"Hiện"}</button><button class="btn sm" data-spcopy="khoa">Chép</button></div></div>
   ${buoc}
   <div class="row" style="margin-top:8px;gap:6px"><button class="btn pri" data-act="splay" ${SP.dang?"disabled":""}>${ic("cloud",20)}Lấy giao dịch mới</button>${LA_DEMO?`<button class="btn" data-act="spthu">Giả lập SePay gửi 1 giao dịch</button>`:""}<button class="btn" data-act="spdoi">Đổi khóa</button><button class="btn" data-act="sptat">Tắt</button></div>
   <p class="sub" style="font-size:.8rem;margin:.6em 0 0">${v.last?`Lần nhận gần nhất: ${esc(v.last)} · tổng ${v.n||0} giao dịch. `:""}Trang tự kiểm tra mỗi phút khi đang mở. Giao dịch trùng mã SePay bị bỏ qua. Chỉ lưu 4 số cuối tài khoản, không giữ mật khẩu ngân hàng.${LA_DEMO?" <b>Bản demo:</b> nút giả lập đóng vai SePay.":""}</p>${SP.loi?`<div class="alert a-bad" style="margin-top:8px">${ic("stop",24)}<span>${esc(SP.loi)}</span></div>`:""}`
  :`<p class="sub" style="font-size:.86rem;margin:.6em 0">SePay theo dõi tài khoản ngân hàng của bạn và báo cho Sổ Sách AI mỗi khi có tiền vào hoặc ra. Giao dịch đi qua cùng luồng phân loại: khoản chắc chắn tự ghi, khoản chưa rõ vào Chờ duyệt, tiền sàn chuyển về không bị tính doanh thu hai lần.</p>
   <button class="btn pri" data-act="spbat">${ic("lock",20)}Tạo khóa kết nối</button>`}</div>`; }
function pKetNoi(){'''
R('function pKetNoi(){', SP_CODE)
R('''<div class="row" style="justify-content:space-between"><h3 style="margin:0">Ngân hàng</h3>''',
  '''${spCard()}<div class="row" style="justify-content:space-between"><h3 style="margin:0">Ngân hàng</h3>''')
R('''if(!S.cfg.ten) S.cfg.ten=ME.ten_ho||""; apDungCfg(); }''', '''if(!S.cfg.ten) S.cfg.ten=ME.ten_ho||""; apDungCfg(); spTuDong(); }''')
R('''  else if(a.act==="dbtatca"){''', r'''  else if(a.act==="spbat"||a.act==="spdoi"){ if(a.act==="spdoi"&&!b.dataset.confirm){ b.dataset.confirm=1; b.textContent="Bấm lần nữa: khóa cũ sẽ hết hiệu lực"; return; }
    (async()=>{ try{ const moi=a.act==="spdoi"; S.kn.sepay=S.kn.sepay||{}; SP.khoa=await SPAPI.khoa(moi); SP.loi=""; SP.napK=1; Object.assign(S.kn.sepay,{on:true,cach:"api",capLuc:S.kn.sepay.capLuc||nowStr()});
      log(moi?"Đổi khóa SePay":"Bật SePay"); luu(); render(); toast(moi?"Đã đổi khóa. Nhớ dán khóa mới vào SePay.":"Đã tạo khóa. Làm theo 4 bước bên dưới."); }catch(e){ toast("Không tạo được khóa: "+(e.message||e)); } })(); }
  else if(a.act==="sptat"){ if(!b.dataset.confirm){ b.dataset.confirm=1; b.textContent="Bấm lần nữa để tắt"; return; } S.kn.sepay.on=false; log("Tắt SePay"); luu(); render(); toast("Đã tắt. Muốn dừng hẳn, xóa webhook trong SePay."); }
  else if(a.act==="sphien"){ SP.hien=!SP.hien; render(); }
  else if(a.act==="splay"){ nhanSePay(false); render(); }
  else if(a.act==="spthu"){ spGiaLap(); toast("SePay (giả lập) vừa gửi 1 giao dịch. Bấm Lấy giao dịch mới."); }
  else if(a.spcopy){ const t=a.spcopy==="url"?SP_URL:SP.khoa; (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast("Đã chép")).catch(()=>toast("Không chép được, hãy chọn và chép tay")); }
  else if(a.act==="dbtatca"){''')
open(p, 'w', encoding='utf-8').write(s)

c = open(css_p, encoding='utf-8').read()
c += '''
/* patch14: thẻ SePay */
.spcard{border:1.5px solid color-mix(in srgb,var(--nut) 35%,transparent)}
.spkv{display:grid;grid-template-columns:max-content 1fr;gap:8px 14px;align-items:center;margin:12px 0 6px}
.spkv .l{font-size:.82rem;color:var(--mut,#667)}
.spcopy{display:flex;gap:6px;align-items:center;flex-wrap:wrap;min-width:0}
.spkv code{font-size:.82rem;word-break:break-all;background:color-mix(in srgb,var(--brand) 10%,transparent);padding:3px 7px;border-radius:7px}
.spbuoc{font-size:.84rem;padding-left:20px;margin:.6em 0}
.spbuoc li{margin:.25em 0}
@media (max-width:560px){.spkv{grid-template-columns:1fr;gap:4px}.spkv .l{margin-top:6px}}
'''
open(css_p, 'w', encoding='utf-8').write(c)
print('OK patch14')
