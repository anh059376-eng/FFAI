W='/tmp/claude-0/web/'
s=open(W+'demo_tpl.html',encoding='utf-8').read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)>=1, a[:80]
    s=s.replace(a,b,cnt)
# 1. icons
i=s.index('const ICONS={')+len('const ICONS={')
s=s[:i]+'''
 cam:`<rect x="5" y="14" width="38" height="26" rx="7" fill="${G.b}"/><path d="M16 14l3-6h10l3 6z" fill="#7FB2E5"/><circle cx="24" cy="27" r="8" fill="#fff"/><circle cx="24" cy="27" r="4.5" fill="#5B8DEF"/>`,
 mic:`<rect x="17" y="5" width="14" height="24" rx="7" fill="${G.p}"/><path d="M11 22a13 13 0 0 0 26 0" stroke="#E07AA8" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="22" y="35" width="4" height="7" rx="2" fill="#E07AA8"/>`,'''+s[i:]
# 2. chat input
rep('''<div class="chatin"><textarea id="o" placeholder="Nhập giao dịch…" aria-label="Tin nhắn"></textarea>''',
'''<div class="chatin"><textarea id="o" placeholder="Nhập, nói hoặc gửi ảnh giao dịch…" aria-label="Tin nhắn"></textarea><input type="file" id="fanh" accept="image/*" hidden><button class="btn sm ghost" data-act="anh" title="Gửi ảnh chuyển khoản, hóa đơn" aria-label="Gửi ảnh">${ic("cam",24)}</button><button class="btn sm ghost ${NGHE?"dangnghe":""}" data-act="mic" title="Nói giao dịch" aria-label="Nhập bằng giọng nói">${ic("mic",24)}</button>''')
rep('''<div class="alert a-info" style="margin-top:12px;font-size:.84rem">Bản demo đọc chữ bằng bộ quy tắc (giống chế độ ngoại tuyến). Bản đầy đủ đọc thêm ảnh chuyển khoản, hóa đơn và giọng nói khi có khóa API.</div>''',
'''<div class="alert a-info" style="margin-top:12px;font-size:.84rem">${ic("cam",22)} <b>Ảnh:</b> bấm nút máy ảnh để gửi ảnh chụp chuyển khoản hoặc hóa đơn; chữ trong ảnh được đọc ngay trên máy bạn, khoản đọc từ ảnh luôn chờ bạn duyệt.<br>${ic("mic",22)} <b>Giọng nói:</b> bấm micro rồi nói, ví dụ "bán hai áo ba trăm nghìn tiền mặt" (Chrome, Edge, Safari).</div>''')
# 3. css
rep('.chatin textarea{','.btn.ghost{background:transparent;border-color:transparent;padding:4px 6px}.btn.dangnghe{animation:bob 1s ease-in-out infinite;background:#fde2ee}\n.ocrbar{height:6px;border-radius:9px;background:var(--line);overflow:hidden;margin-top:6px}.ocrbar i{display:block;height:100%;background:#8B7CF6;transition:width .3s}\n.chatin textarea{')
# 4. functions
rep('function gui(text){','''// ===== Đọc ảnh (OCR chạy trên trình duyệt) và giọng nói =====
let NGHE=false, NHAN_DANG=null, TESS=null;
function napTesseract(){ if(TESS) return TESS; TESS=new Promise((ok,loi)=>{ if(window.Tesseract) return ok(window.Tesseract); const sc=document.createElement("script"); sc.src="https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js"; sc.onload=()=>ok(window.Tesseract); sc.onerror=()=>{TESS=null;loi(new Error("Không tải được bộ đọc ảnh"));}; document.head.appendChild(sc); }); return TESS; }
function docTuAnh(txt, md){
  const dongs=txt.split(/\\n/).map(x=>x.replace(/\\s+/g," ").trim()).filter(Boolean);
  const tienRe=/([+\\-]?)\\s*(\\d{1,3}(?:[.,]\\d{3})+|\\d{4,10})\\s*(vnd|vnđ|đ|₫|d)?\\b/i;
  let st=null, kq=null;
  for(const d of dongs){ if(/s[ốo] d[ưu]|balance|s[ốo] t[àa]i kho[ảa]n|stk|m[ãa] giao d[ịi]ch|ref|ft\\d/i.test(d)) continue;
    const m=d.match(tienRe); if(!m) continue; const v=+m[2].replace(/[.,]/g,""); if(v<1000) continue;
    const diem=(/s[ốo] ti[ềe]n|amount|chuy[ểe]n kho[ảa]n th[àa]nh c[ôo]ng|t[ổo]ng c[ộo]ng|th[àa]nh ti[ềe]n|total/i.test(d)?3:0)+(m[1]==="+"?2:0)+(m[3]?1:0);
    if(!kq||diem>kq.diem) kq={v,diem}; }
  if(kq) st=kq.v;
  let nd=""; const iNd=dongs.findIndex(d=>/n[ộo]i dung|l[ờo]i nh[ắa]n|content|message|di[ễe]n gi[ảa]i|description/i.test(d));
  if(iNd>=0){ nd=dongs[iNd].replace(/^.*?(n[ộo]i dung|l[ờo]i nh[ắa]n|content|message|di[ễe]n gi[ảa]i|description)\\s*[:：]?\\s*/i,""); if(!nd&&dongs[iNd+1]) nd=dongs[iNd+1]; }
  if(!nd){ const hd=dongs.find(d=>/h[óo]a đ[ơo]n|invoice|bill/i.test(d)); nd=hd||dongs.slice(0,2).join(" "); }
  const ngay=docNgay(txt,md);
  if(st==null) return null;
  let [loai,tc]=phanLoai(nd+" "+txt); if(/h[óo]a đ[ơo]n|nh[ậa]p h[àa]ng|phi[ếe]u xu[ấa]t/i.test(txt)&&loai==="khac") loai="nhap_hang";
  return {ngay,so_tien:st,loai,nguon:"anh",mo_ta:("Ảnh: "+(nd||"chuyển khoản")).slice(0,200),tc:Math.min(tc,.6),phi:0,thue:0};
}
async function guiAnh(file){
  if(!file) return; if(file.size>8e6){ toast("Ảnh quá lớn (tối đa 8 MB)"); return; }
  NEWMSG=true; const url=URL.createObjectURL(file);
  S.chat.push({me:true,t:`<img src="${url}" alt="Ảnh đã gửi" style="max-width:220px;max-height:260px;border-radius:12px;display:block">`,tam:true});
  S.chat.push({me:false,t:`Đang đọc chữ trong ảnh… <span id="ocrpt">0%</span><div class="ocrbar"><i id="ocrbar" style="width:0%"></i></div>`,tam:true});
  render();
  try{
    const T=await napTesseract();
    const r=await T.recognize(file,"vie+eng",{logger:m=>{ if(m.status==="recognizing text"){ const p=Math.round(m.progress*100); const a=document.getElementById("ocrpt"), b=document.getElementById("ocrbar"); if(a) a.textContent=p+"%"; if(b) b.style.width=p+"%"; } }});
    const txt=(r&&r.data&&r.data.text)||""; S.chat=S.chat.filter(m=>!m.tam);
    S.chat.push({me:true,t:`${ic("cam",20)} Ảnh: ${esc(file.name||"ảnh chụp")}`});
    const g=docTuAnh(txt,HOM_NAY);
    log("Nhập liệu (ảnh)",{doc_duoc:!!g});
    if(!g){ S.chat.push({me:false,t:`Mình chưa tìm thấy số tiền trong ảnh này. Chữ đọc được:<div class="sub" style="font-size:.82rem;white-space:pre-wrap;max-height:120px;overflow:auto">${esc(txt.slice(0,400))||"(trống)"}</div>Bạn chụp rõ hơn hoặc gõ lại giúp mình.`}); }
    else { const [d]=ghiNhan([g]); S.hoi.push(d.id);
      S.chat.push({me:false,t:`Từ ảnh, mình đọc được khoản <b>${tien(d.so_tien)}</b> ngày ${vn(d.ngay)}${d.loai!=="khac"?`, có vẻ là <b>${LOAI[d.loai]}</b>`:""}. Khoản đọc từ ảnh luôn chờ bạn xác nhận trước khi vào sổ.`,ids:[d.id]}); }
  }catch(err){ S.chat=S.chat.filter(m=>!m.tam); S.chat.push({me:false,t:"Chưa đọc được ảnh: "+esc(err.message||String(err))+". Kiểm tra kết nối mạng rồi thử lại."}); }
  URL.revokeObjectURL(url); luu(); render();
}
function batMic(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){ toast("Trình duyệt này chưa hỗ trợ nhập giọng nói. Hãy dùng Chrome, Edge hoặc Safari."); return; }
  if(NGHE&&NHAN_DANG){ NHAN_DANG.stop(); return; }
  const r=new SR(); r.lang="vi-VN"; r.interimResults=true; r.continuous=false; NHAN_DANG=r;
  const o=document.getElementById("o"); const goc=o?o.value:"";
  r.onresult=e=>{ let t=""; for(const x of e.results) t+=x[0].transcript; const el=document.getElementById("o"); if(el) el.value=(goc?goc+"\\n":"")+chuanHoaNoi(t); };
  r.onerror=e=>{ toast(e.error==="not-allowed"?"Bạn chưa cho phép dùng micro":"Không nghe rõ, thử lại nhé"); };
  r.onend=()=>{ NGHE=false; NHAN_DANG=null; const el=document.getElementById("o"); const v=el?el.value:""; render(); const el2=document.getElementById("o"); if(el2){ el2.value=v; el2.focus(); } if(v.trim()&&v!==goc) toast("Kiểm tra lại câu vừa nói rồi bấm Gửi"); };
  NGHE=true; const v=o?o.value:""; render(); const el=document.getElementById("o"); if(el) el.value=v; r.start(); log("Nhập liệu (giọng nói)");
}
function chuanHoaNoi(t){ // "ba trăm nghìn" -> "300 nghìn"; "một triệu hai" -> "1 triệu 2"
  const so={"không":0,"một":1,"mốt":1,"hai":2,"ba":3,"bốn":4,"tư":4,"năm":5,"lăm":5,"sáu":6,"bảy":7,"tám":8,"chín":9};
  return t.replace(/((?:(?:không|một|mốt|hai|ba|bốn|tư|năm|lăm|sáu|bảy|tám|chín|mười|mươi|trăm|lẻ|linh)\\s*)+)(?=\\s*(nghìn|ngàn|triệu|củ|k)\\b)/gi,(cum)=>{
    const w=cum.trim().toLowerCase().split(/\\s+/); let tong=0,cur=0;
    for(const x of w){ if(x in so) cur=cur*0+so[x]+ (cur>=10&&cur%10===0?cur:0) ; else if(x==="mười"){ cur=10; } else if(x==="mươi"){ cur=cur*10; } else if(x==="trăm"){ tong+=cur*100; cur=0; } }
    return String(tong+cur)+" "; }).replace(/\\s+/g," ");
}
function gui(text){''')
# 5. click handlers
rep('''  else if(a.act==="gui"){ gui(document.getElementById("o").value); }''','''  else if(a.act==="gui"){ gui(document.getElementById("o").value); }
  else if(a.act==="anh"){ const f=document.getElementById("fanh"); if(f){ f.value=""; f.click(); } }
  else if(a.act==="mic"){ batMic(); }''')
rep('document.addEventListener("click",e=>{','document.addEventListener("change",e=>{ if(e.target&&e.target.id==="fanh"&&e.target.files&&e.target.files[0]) guiAnh(e.target.files[0]); });\ndocument.addEventListener("click",e=>{',1)
open(W+'demo_tpl.html','w',encoding='utf-8').write(s); print('ok')
