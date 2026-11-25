# patch6_ai.py · Nối Trợ lý ghi sổ với Gemini qua hàm máy chủ Supabase "doc-giao-dich".
# Áp được lên src/demo_tpl.html (khuôn gốc) hoặc assets/app.js (bản đã build). Chạy: python3 patch6_ai.py <file>
import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()

def R(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, f'{p}: tìm thấy {c} lần (cần {n}): {a[:70]!r}'
    s = s.replace(a, b)

# 1) Hàm gọi AI, đặt ngay sau bộ quy tắc
R('''// ===== Đối soát trùng (core/dedup.py) =====''', '''// ===== Đọc bằng AI (Gemini qua hàm máy chủ Supabase "doc-giao-dich") =====
// Khóa Gemini nằm ở máy chủ (secret gemini_API), trang web chỉ gửi tin nhắn. AI chỉ đọc và phân loại,
// mọi phép cộng dồn và cảnh báo ngưỡng vẫn do code thường tính. AI lỗi thì quay về bộ quy tắc ở trên.
const AI_URL = CFG_SB.supabaseUrl ? CFG_SB.supabaseUrl.replace(/\\/$/,"")+"/functions/v1/doc-giao-dich" : "";
async function veAI(){ // vé gọi hàm: phiên đăng nhập thật nếu có, không thì khóa anon (bản dùng thử)
  try{ if(!LA_DEMO&&SB){ const {data}=await SB.auth.getSession(); if(data&&data.session) return data.session.access_token; } }catch(e){}
  return CFG_SB.supabaseAnonKey; }
async function docBangAI(text, md){
  if(!AI_URL||!CFG_SB.supabaseAnonKey) throw new Error("chưa cấu hình máy chủ AI");
  const ve=await veAI(), ctl=new AbortController(), hen=setTimeout(()=>ctl.abort(),25000);
  try{
    const r=await fetch(AI_URL,{method:"POST",signal:ctl.signal,headers:{"Content-Type":"application/json","Authorization":"Bearer "+ve,"apikey":CFG_SB.supabaseAnonKey},body:JSON.stringify({text,hom_nay:iso(md)})});
    const d=await r.json().catch(()=>({}));
    if(!r.ok||!d.ok) throw new Error(d.loi||("HTTP "+r.status));
    // Đối chiếu với bộ quy tắc: số tiền AI đọc khác số quy tắc thấy rõ ràng thì hạ độ tin cậy để người bán duyệt.
    const soQT=new Set(docQuyTac(chuanHoaNoi(text),md).map(g=>Math.abs(g.so_tien)));
    const ds=(d.giao_dich||[]).map(g=>{ let tc=+g.do_tin_cay||0; let lech=false;
      if(g.can_hoi_lai) tc=Math.min(tc,.6);
      if(soQT.size&&!soQT.has(Math.abs(g.so_tien))){ tc=Math.min(tc,.6); lech=true; }
      return {ngay:g.ngay,so_tien:g.so_tien,loai:g.loai,nguon:g.tien_mat?"tien_mat":"tin_nhan",mo_ta:String(g.mo_ta||text).slice(0,200),tc,phi:0,thue:0,
        doc:"ai",ly_do:String(g.ly_do||"").replace(/\\b(ban_hang|nhap_hang|ca_nhan|khac)\\b/g,m=>(LOAI[m]||"chưa rõ").toLowerCase())+(lech?" (số tiền khác với bộ quy tắc, cần bạn xem lại)":"")}; });
    return {ds,model:d.model,ms:d.ms};
  } finally { clearTimeout(hen); }
}
// ===== Đối soát trùng (core/dedup.py) =====''')

# 2) gui() thành async: thử AI trước, lỗi thì dùng bộ quy tắc
R('''function gui(text){
  text=text.trim(); if(!text) return; NEWMSG=true;
  S.chat.push({me:true,t:esc(text).replace(/\\n/g,"<br>")});
  const ds=ghiNhan(docQuyTac(text,HOM_NAY));
  log("Nhập liệu (chat)",{so_gd:ds.length});
  if(!ds.length) S.chat.push({me:false,t:"Mình chưa thấy số tiền nào trong tin này. Bạn ghi rõ hơn giúp mình, ví dụ <i>bán 2 áo 300k</i>."});
  else { const d={da_ghi:0,cho_duyet:0,trung:0}; ds.forEach(g=>d[g.tt]++);
    S.chat.push({me:false,t:`Mình đọc được <b>${ds.length} giao dịch</b>: ${d.da_ghi} đã tự ghi sổ${d.cho_duyet?`, <b>${d.cho_duyet} cần bạn xác nhận</b>`:""}${d.trung?`, <b>${d.trung} nghi trùng</b>`:""}.`,ids:ds.map(g=>g.id)});''',
'''let DANG_DOC=false;
async function gui(text){
  text=text.trim(); if(!text||DANG_DOC) return; NEWMSG=true; DANG_DOC=true;
  S.chat.push({me:true,t:esc(text).replace(/\\n/g,"<br>")});
  S.chat.push({me:false,t:`<span class="sub">${ic("spark",18)} AI đang đọc tin nhắn…</span>`,tam:true}); render();
  let tho, cach="", loiAI="";
  try{ const k=await docBangAI(text,HOM_NAY); tho=k.ds; cach=`Đọc bằng AI (${esc(k.model||"Gemini")}, ${((k.ms||0)/1000).toFixed(1)} giây)`; }
  catch(err){ loiAI=err&&err.name==="AbortError"?"quá thời gian chờ":(err&&err.message||String(err)); tho=docQuyTac(chuanHoaNoi(text),HOM_NAY).map(g=>({...g,doc:"quy_tac"})); cach=`AI tạm không trả lời (${esc(loiAI)}), mình đọc bằng bộ quy tắc`; }
  DANG_DOC=false; S.chat=S.chat.filter(m=>!m.tam);
  const ds=ghiNhan(tho);
  log("Nhập liệu (chat)",{so_gd:ds.length,doc:loiAI?"quy_tac":"ai",loi_ai:loiAI||undefined});
  if(!ds.length) S.chat.push({me:false,t:"Mình chưa thấy số tiền nào trong tin này. Bạn ghi rõ hơn giúp mình, ví dụ <i>bán 2 áo 300k</i>."+`<div class="sub" style="font-size:.78rem;margin-top:4px">${cach}</div>`});
  else { const d={da_ghi:0,cho_duyet:0,trung:0}; ds.forEach(g=>d[g.tt]++);
    const hieu=ds.filter(g=>g.ly_do).map(g=>`<li>${tien(g.so_tien)}: ${esc(g.ly_do)}</li>`).join("");
    S.chat.push({me:false,t:`Mình đọc được <b>${ds.length} giao dịch</b>: ${d.da_ghi} đã tự ghi sổ${d.cho_duyet?`, <b>${d.cho_duyet} cần bạn xác nhận</b>`:""}${d.trung?`, <b>${d.trung} nghi trùng</b>`:""}.${hieu?`<ul style="margin:6px 0 0;padding-left:18px;font-size:.86rem">${hieu}</ul>`:""}<div class="sub" style="font-size:.78rem;margin-top:4px">${cach}</div>`,ids:ds.map(g=>g.id)});''')

# 3) Thẻ hỏi lại hiện cách AI hiểu
R('''<i>(${esc(t.mo_ta.slice(0,60))})</i> là tiền gì vậy bạn?''',
  '''<i>(${esc(t.mo_ta.slice(0,60))})</i> là tiền gì vậy bạn?${t.ly_do?`<div class="sub" style="font-size:.82rem;margin-top:2px">AI hiểu: ${esc(t.ly_do)}${t.loai&&t.loai!=="khac"?` · đoán là <b>${LOAI[t.loai]}</b>`:""}</div>`:""}''')

# 4) Chân trang khớp với thực tế
R('Bản demo chạy trong trình duyệt, viết lại bằng JavaScript từ đồ án Python (Streamlit). ',
  'Trợ lý đọc tin nhắn bằng Gemini qua hàm máy chủ, tự quay về bộ quy tắc khi AI lỗi. ')

open(p, 'w', encoding='utf-8').write(s)
print('OK', p)
