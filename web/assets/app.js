const LICH_SU = window.LICH_SU || [];
const SAMPLE_MSG = ["bán 2 áo 300k ngày 3/11","khách ck đơn váy 1tr2 ngày 5/11","chốt đơn chị Hoa 450 nghìn ngày 6/11","nhập hàng đợt 3 hết 5 triệu ngày 2/11","mẹ gửi 2tr ngày 4/11","e gửi c 280 nha ngày 7/11"];
const SAMPLE_SAN = [["2026-11-07","SP001",500000,40000,7500],["2026-11-08","SP002",320000,25600,4800]];
const SAMPLE_SK = [["2026-11-04",2000000,"ME GUI CON"],["2026-11-05",1200000,"NGUYEN THI A chuyen tien don vay"],["2026-11-06",450000,"HOA ck"],["2026-11-08",452500,"SAN TMDT thanh toan don SP001"],["2026-11-09",620000,"TRAN VAN B chuyen khoan"]];

// ===== Bộ icon 3D kiểu đất sét pastel (SVG tự vẽ) =====
const G={v:"url(#gv)",b:"url(#gb)",p:"url(#gp)",m:"url(#gm)",o:"url(#go)",y:"url(#gy)",c:"url(#gc)"};
const HL='<ellipse cx="17" cy="13" rx="7" ry="3.2" fill="#fff" opacity=".45"/>';
function gearPath(cx,cy,R,r,n){let d="";for(let i=0;i<n*2;i++){const a=Math.PI*i/n, rr=i%2?r:R; const a1=a-Math.PI/n*.45, a2=a+Math.PI/n*.45;
  d+=(i?"L":"M")+(cx+rr*Math.cos(a1)).toFixed(1)+","+(cy+rr*Math.sin(a1)).toFixed(1)+"L"+(cx+rr*Math.cos(a2)).toFixed(1)+","+(cy+rr*Math.sin(a2)).toFixed(1);}return d+"Z";}
const ICONS={
 sun:`<circle cx="24" cy="24" r="9" fill="#F7B955"/><g stroke="#F7B955" stroke-width="3.5" stroke-linecap="round"><path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.5 10.5l3.5 3.5M34 34l3.5 3.5M10.5 37.5 14 34M34 14l3.5-3.5"/></g>`,
 moon:`<path d="M30 6a18 18 0 1 0 12 26A15 15 0 0 1 30 6z" fill="#8FB2F2"/><circle cx="34" cy="12" r="2" fill="#F7B955"/><circle cx="40" cy="20" r="1.5" fill="#F7B955"/>`,
 eye:`<path d="M4 24s7-13 20-13 20 13 20 13-7 13-20 13S4 24 4 24z" fill="#B7D3F6"/><circle cx="24" cy="24" r="8" fill="#4F7FE0"/><circle cx="26.5" cy="21.5" r="2.5" fill="#fff"/>`,
 cam:`<rect x="5" y="14" width="38" height="26" rx="7" fill="${G.b}"/><path d="M16 14l3-6h10l3 6z" fill="#7FB2E5"/><circle cx="24" cy="27" r="8" fill="#fff"/><circle cx="24" cy="27" r="4.5" fill="#5B8DEF"/>`,
 mic:`<rect x="17" y="5" width="14" height="24" rx="7" fill="${G.p}"/><path d="M11 22a13 13 0 0 0 26 0" stroke="#E07AA8" stroke-width="3.5" fill="none" stroke-linecap="round"/><rect x="22" y="35" width="4" height="7" rx="2" fill="#E07AA8"/>`,
 bank:`<path d="M6 18 24 7l18 11z" fill="${G.v}"/><rect x="7" y="18" width="34" height="4" rx="2" fill="${G.v}"/><rect x="11" y="23" width="5" height="12" rx="2" fill="${G.c}"/><rect x="21.5" y="23" width="5" height="12" rx="2" fill="${G.c}"/><rect x="32" y="23" width="5" height="12" rx="2" fill="${G.c}"/><rect x="6" y="35" width="36" height="6" rx="3" fill="${G.b}"/><circle cx="24" cy="14" r="2.6" fill="${G.y}"/>`,
 home:`<path d="M7 24 24 9l17 15" fill="none" stroke="${G.p}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="12" y="22" width="24" height="19" rx="5" fill="${G.c}"/><rect x="20.5" y="29" width="7" height="12" rx="2.5" fill="${G.v}"/>`,
 chat:`<path d="M12 8h14a9 9 0 0 1 0 18h-9l-6 5v-5.5A9 9 0 0 1 12 8z" fill="${G.v}"/><path d="M24 19h12a7.5 7.5 0 0 1 0 15h-1v5l-6-5h-5a7.5 7.5 0 0 1 0-15z" fill="${G.c}"/><circle cx="25" cy="26.5" r="1.9" fill="#7C97EE"/><circle cx="30.5" cy="26.5" r="1.9" fill="#7C97EE"/><circle cx="36" cy="26.5" r="1.9" fill="#7C97EE"/>`,
 check:`<circle cx="24" cy="24" r="18" fill="${G.m}"/>${HL}<path d="m15.5 24.5 6 6 11-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
 ledger:`<rect x="9" y="6" width="30" height="36" rx="7" fill="${G.b}"/><rect x="14" y="11" width="21" height="26" rx="4" fill="${G.c}"/><rect x="18" y="17" width="13" height="2.6" rx="1.3" fill="#B7A9F5"/><rect x="18" y="22.5" width="13" height="2.6" rx="1.3" fill="#B7A9F5"/><rect x="18" y="28" width="8" height="2.6" rx="1.3" fill="#B7A9F5"/>`,
 receipt:`<path d="M11 9a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v33l-4.3-3-4.3 3-4.4-3-4.3 3-4.4-3L11 42z" fill="${G.c}"/><rect x="16" y="13" width="16" height="2.6" rx="1.3" fill="#B7A9F5"/><rect x="16" y="19" width="16" height="2.6" rx="1.3" fill="#B7A9F5"/><rect x="16" y="25" width="10" height="2.6" rx="1.3" fill="#B7A9F5"/><circle cx="30" cy="31" r="3.4" fill="${G.p}"/>`,
 bell:`<path d="M13 32c0-12 4-20 11-20s11 8 11 20z" fill="${G.p}"/><rect x="9" y="30.5" width="30" height="6" rx="3" fill="${G.p}"/><circle cx="24" cy="40" r="3.6" fill="${G.o}"/><circle cx="24" cy="10" r="2.6" fill="${G.p}"/><circle cx="35.5" cy="12" r="6" fill="#EF6B7E"/><text x="35.5" y="15.2" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff" style="fill:#fff">1</text>`,
 law:`<rect x="10" y="6" width="28" height="36" rx="6" fill="${G.c}"/><path d="M29 6h3a6 6 0 0 1 6 6v3h-5a4 4 0 0 1-4-4z" fill="${G.v}"/><circle cx="24" cy="26" r="9" fill="${G.b}"/><text x="24" y="30.5" text-anchor="middle" font-size="12" font-weight="800" style="fill:#fff">?</text>`,
 gear:`<path d="${gearPath(24,24,19,14.5,8)}" fill="${G.v}" stroke="${G.v}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24" cy="24" r="6.5" fill="${G.c}"/>`,
 shield:`<path d="M24 5 39 10.5V23c0 9.5-6.5 16-15 19.5C15.5 39 9 32.5 9 23V10.5z" fill="${G.b}"/>${HL}<path d="m17 23.5 5 5 9-10" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
 doc:`<path d="M12 6h16l10 10v22a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5z" fill="${G.c}"/><path d="M28 6l10 10h-6a4 4 0 0 1-4-4z" fill="${G.v}"/><rect x="13" y="21" width="18" height="2.6" rx="1.3" fill="#B7A9F5"/><rect x="13" y="27" width="18" height="2.6" rx="1.3" fill="#B7A9F5"/><rect x="13" y="33" width="11" height="2.6" rx="1.3" fill="#B7A9F5"/>`,
 sliders:`<rect x="6" y="11" width="36" height="4" rx="2" fill="${G.c}"/><rect x="6" y="22" width="36" height="4" rx="2" fill="${G.c}"/><rect x="6" y="33" width="36" height="4" rx="2" fill="${G.c}"/><circle cx="30" cy="13" r="5.5" fill="${G.p}"/><circle cx="16" cy="24" r="5.5" fill="${G.b}"/><circle cx="26" cy="35" r="5.5" fill="${G.m}"/>`,
 clip:`<rect x="9" y="9" width="30" height="34" rx="7" fill="${G.m}"/><rect x="14" y="14" width="20" height="24" rx="4" fill="${G.c}"/><rect x="17" y="5" width="14" height="8" rx="4" fill="${G.v}"/><rect x="18" y="21" width="12" height="2.4" rx="1.2" fill="#9ED9C6"/><rect x="18" y="27" width="12" height="2.4" rx="1.2" fill="#9ED9C6"/>`,
 folder:`<path d="M6 13a5 5 0 0 1 5-5h9l4 4h13a5 5 0 0 1 5 5v19a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" fill="${G.m}"/><rect x="11" y="14" width="26" height="14" rx="3" fill="${G.c}"/><path d="M5 22a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4l-2 15a5 5 0 0 1-5 4H11a5 5 0 0 1-5-4z" fill="${G.m}"/>`,
 chart:`<rect x="6" y="38" width="36" height="4.5" rx="2.25" fill="${G.c}"/><rect x="9" y="22" width="8" height="15" rx="3" fill="${G.v}"/><rect x="20" y="9" width="8" height="28" rx="3" fill="${G.b}"/><rect x="31" y="17" width="8" height="20" rx="3" fill="${G.m}"/>`,
 coin:`<circle cx="24" cy="24" r="18" fill="${G.y}"/><circle cx="24" cy="24" r="13" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.5"/>${HL}<text x="24" y="30" text-anchor="middle" font-size="17" font-weight="800" style="fill:#B7791F">đ</text>`,
 cal:`<rect x="7" y="10" width="34" height="31" rx="7" fill="${G.c}"/><path d="M7 17a7 7 0 0 1 7-7h20a7 7 0 0 1 7 7v2H7z" fill="${G.p}"/><rect x="15" y="5" width="4" height="9" rx="2" fill="${G.c}" stroke="#E7DDF2"/><rect x="29" y="5" width="4" height="9" rx="2" fill="${G.c}" stroke="#E7DDF2"/>${[0,1,2].map(i=>[0,1,2].map(j=>`<rect x="${13+i*8}" y="${24+j*5.2}" width="5" height="3.6" rx="1.4" fill="${i==2&&j==2?"#EF6B7E":"#C3B8F5"}"/>`).join("")).join("")}`,
 trend:`<rect x="6" y="8" width="36" height="32" rx="8" fill="${G.c}"/><path d="m12 31 8-8 6 5 10-11" fill="none" stroke="${G.v}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="36" cy="17" r="4" fill="${G.o}"/>`,
 clock:`<circle cx="24" cy="24" r="18" fill="${G.o}"/>${HL}<circle cx="24" cy="24" r="12.5" fill="${G.c}"/><path d="M24 16v8l5 4" fill="none" stroke="#F08A62" stroke-width="3.4" stroke-linecap="round"/>`,
 user:`<circle cx="24" cy="24" r="19" fill="${G.b}"/><circle cx="24" cy="19" r="6.5" fill="${G.c}"/><path d="M12 36c1.5-6.5 6.5-9.5 12-9.5s10.5 3 12 9.5a17 17 0 0 1-24 0z" fill="${G.c}"/>`,
 store:`<rect x="9" y="20" width="30" height="21" rx="5" fill="${G.c}"/><path d="M7 14l4-7h26l4 7v2a5 5 0 0 1-10 0 5 5 0 0 1-10 0 5 5 0 0 1-10 0 5 5 0 0 1-4 0z" fill="${G.o}"/><rect x="20" y="29" width="8" height="12" rx="2.5" fill="${G.v}"/>`,
 spark:`<path d="M24 5c1.7 9.3 5.7 13.3 15 15-9.3 1.7-13.3 5.7-15 15-1.7-9.3-5.7-13.3-15-15 9.3-1.7 13.3-5.7 15-15z" fill="${G.v}"/><path d="M37 30c.7 3.6 2.2 5.1 5.8 5.8-3.6.7-5.1 2.2-5.8 5.8-.7-3.6-2.2-5.1-5.8-5.8 3.6-.7 5.1-2.2 5.8-5.8z" fill="${G.y}"/>`,
 send:`<path d="M42 7 6 22l13 5 4 13 6-9 8 4z" fill="${G.v}"/><path d="M42 7 19 27l4 13 3-11z" fill="#8B7CF6" opacity=".55"/>`,
 cloud:`<path d="M14 36a8 8 0 0 1-1-16 11 11 0 0 1 21-3 8.5 8.5 0 0 1 1 19z" fill="${G.c}"/><path d="M24 33V21m-5 5 5-5 5 5" fill="none" stroke="#7C97EE" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
 bag:`<path d="M17 16v-2a7 7 0 0 1 14 0v2" fill="none" stroke="${G.p}" stroke-width="3.5" stroke-linecap="round"/><path d="M10 17a3 3 0 0 1 3-3h22a3 3 0 0 1 3 3l2 20a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5z" fill="${G.p}"/>${HL}`,
 box:`<path d="M24 6 41 14v20L24 42 7 34V14z" fill="${G.o}"/><path d="M7 14l17 8 17-8" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.4"/><path d="M24 22v20" stroke="#fff" stroke-opacity=".6" stroke-width="2.4"/>`,
 family:`<circle cx="17" cy="16" r="6" fill="${G.b}"/><circle cx="32" cy="19" r="5" fill="${G.m}"/><path d="M6 38c1-8 5.5-12 11-12s10 4 11 12z" fill="${G.b}"/><path d="M23 39c1-7 4.6-10 9-10s8 3 9 10z" fill="${G.m}"/>`,
 warn:`<path d="M21 8.5a3.5 3.5 0 0 1 6 0l15 26A3.5 3.5 0 0 1 39 40H9a3.5 3.5 0 0 1-3-5.5z" fill="${G.o}"/><rect x="22" y="17" width="4" height="12" rx="2" fill="#fff"/><circle cx="24" cy="34" r="2.4" fill="#fff"/>`,
 stop:`<path d="M17 6h14l11 11v14L31 42H17L6 31V17z" fill="${G.p}"/><path d="M18 18l12 12m0-12L18 30" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`,
 orb:`<circle cx="24" cy="24" r="17" fill="${G.v}"/><circle cx="18" cy="17" r="6" fill="#fff" opacity=".55"/><circle cx="31" cy="31" r="4" fill="${G.p}" opacity=".7"/>`,
 trash:`<rect x="10" y="12" width="28" height="5" rx="2.5" fill="${G.p}"/><path d="M13 19h22l-2 18a5 5 0 0 1-5 4.5h-8a5 5 0 0 1-5-4.5z" fill="${G.p}"/><rect x="19" y="7" width="10" height="6" rx="3" fill="${G.p}"/>`,
 plus:`<circle cx="24" cy="24" r="18" fill="${G.m}"/>${HL}<path d="M24 15v18M15 24h18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
 lock:`<path d="M16 21v-5a8 8 0 0 1 16 0v5" fill="none" stroke="${G.c}" stroke-width="5"/><rect x="10" y="20" width="28" height="22" rx="7" fill="${G.m}"/><circle cx="24" cy="29" r="3.2" fill="#2E8A73"/><rect x="22.6" y="30" width="2.8" height="6" rx="1.4" fill="#2E8A73"/>`,
 out:`<rect x="8" y="7" width="22" height="34" rx="6" fill="${G.c}"/><path d="M24 24h17m-6-6 6 6-6 6" fill="none" stroke="#8B7CF6" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>`,
 search:`<circle cx="21" cy="21" r="12" fill="none" stroke="${G.b}" stroke-width="6"/><path d="m30 30 9 9" stroke="${G.b}" stroke-width="6" stroke-linecap="round"/>`,
};
function ic3(n){ return ic(n,30); }
function ic(n,s=28,cls=""){ return `<svg class="ic3 ${cls}" width="${s}" height="${s}" viewBox="0 0 48 48" aria-hidden="true"><g filter="url(#clay)">${ICONS[n]||ICONS.spark}</g></svg>`; }

// ===== Quy tắc (bản chuyển từ core/rules.py) =====
const NGUONG_MD = 1_000_000_000, SO_NGAY_KHOP = 1; let MUC_CANH_BAO = .8, NGUONG_TU_GHI = .8; // quản trị viên đặt riêng cho từng hộ
const LOAI = {ban_hang:"Bán hàng",nhap_hang:"Nhập hàng / chi phí",ca_nhan:"Cá nhân",khac:"Chưa rõ"};
const LOAI_P = {ban_hang:"p-ok",nhap_hang:"p-warn",ca_nhan:"p-mute",khac:"p-vio"};
const NGUON = {tin_nhan:"Tin nhắn",anh:"Ảnh",tien_mat:"Tiền mặt",sao_ke:"Sao kê ngân hàng",san:"Sàn TMĐT"};
const LA_HOAN = v => /(^|[^a-z])(hoan tien|hoan lai|tra hang|huy don|khach tra|refund|return)([^a-z]|$)/.test(bodau(v));
function loaiPill(t){ return t.loai==="ban_hang"&&t.so_tien<0?pill("Hoàn tiền / trả hàng","p-bad"):t.loai==="ca_nhan"&&!t.nhan?pill("Tiền cá nhân · không tính doanh thu","p-cn"):pill(tenNhan(t)||LOAI[t.loai],LOAI_P[t.loai]); }
// Nhãn AI: khoản do Gemini đọc / phân loại hiện "AI xx%" để người bán biết đâu là máy đoán.
function aiPill(t){ const a=t.ai||(t.doc==="ai"?{tc:t.tc}:null); if(!a) return ""; return `<span class="pill p-ai" title="${esc(t.ai&&t.ai.ly_do||t.ly_do||"Đọc bằng AI Gemini")}">AI ${Math.round((a.tc||0)*100)}%</span>`; }
// ===== Điều khoản sử dụng & xác nhận (12/12/2026) =====
const DK_VER="2026-12-12";
const AI_CHE={tu_ghi:["Tự ghi khoản AI chắc chắn","Khoản AI chắc chắn từ ngưỡng tự ghi trở lên vào sổ ngay; khoản chưa chắc, nghi trùng hoặc AI và bộ quy tắc đoán khác nhau vào Chờ duyệt."],
  luon_hoi:["Luôn hỏi tôi trước khi ghi","Mọi khoản (kể cả AI rất chắc) đều vào Chờ duyệt, chỉ vào sổ khi bạn bấm Ghi sổ."]};
const luonHoi=()=>typeof S!=="undefined"&&S&&S.cfg&&S.cfg.ai_che_do==="luon_hoi";
const DK_HTML=`<h3>Điều khoản sử dụng Sổ Sách AI</h3><p class="sub">Phiên bản ${DK_VER.split("-").reverse().join("/")}. Vui lòng đọc trước khi dùng.</p>
<ol class="dkds">
<li><b>Sổ Sách AI là công cụ hỗ trợ ghi sổ</b> cho hộ, cá nhân kinh doanh. Ứng dụng <b>không phải dịch vụ tư vấn thuế</b>, không kê khai, không nộp tờ khai thay bạn. Con số cuối cùng trên sổ và trên tờ khai do bạn chịu trách nhiệm.</li>
<li><b>AI có thể sai.</b> Trợ lý dùng mô hình ngôn ngữ lớn Google Gemini để đọc tin nhắn, ảnh chứng từ, phân biệt <b>tiền cá nhân</b> với <b>doanh thu</b>. Mỗi khoản AI đọc đều có <b>lý do</b> và <b>độ tin cậy</b>; khoản chưa chắc phải qua mục <b>Chờ duyệt</b>. Bạn cần xem lại sổ trước khi dùng cho bất kỳ việc kê khai nào.</li>
<li><b>Chỉ doanh thu được ghi vào sổ S1a-HKD</b> và cộng vào ngưỡng doanh thu năm. Tiền cá nhân (người thân gửi, vay, trả nợ, lương…) được lọc ra, vẫn xem lại được ở Tất cả giao dịch.</li>
<li><b>Dữ liệu gửi cho AI:</b> chỉ nội dung bạn gửi (tin nhắn, ảnh, nội dung chuyển khoản) được chuyển tới Gemini qua máy chủ của Sổ Sách AI để xử lý; khóa API không nằm trong trang web. Không gửi mật khẩu, mã OTP, số thẻ vào khung chat.</li>
<li><b>Nhật ký sử dụng AI:</b> mỗi lượt gọi AI được ghi lại (thời điểm, chức năng, mô hình, kết quả, độ tin cậy, cảnh báo an toàn), <b>không lưu nội dung gốc</b>, trừ đoạn trích ngắn khi hệ thống nghi bị tấn công. Bạn xem nhật ký của mình ở Cài đặt; quản trị viên xem để giám sát chất lượng và an toàn.</li>
<li><b>Sử dụng đúng mục đích:</b> không cố tình chèn câu lệnh điều khiển AI (prompt injection), không dò khóa, không làm quá tải hệ thống. Nội dung bị nghi tấn công sẽ bị từ chối hoặc chuyển sang duyệt tay. Mỗi tài khoản có giới hạn lượt AI mỗi ngày; hết lượt vẫn ghi sổ được bằng bộ quy tắc.</li>
<li><b>Quyền của bạn:</b> tải sao lưu, xóa dữ liệu sổ bất cứ lúc nào ở Cài đặt &gt; Dữ liệu; đổi chế độ xác nhận ghi sổ ở Cài đặt &gt; AI & điều khoản.</li>
</ol>`;
function moDieuKhoan(){ const d=document.createElement("div"); d.className="dkmodal"; d.setAttribute("role","dialog"); d.setAttribute("aria-modal","true");
  d.innerHTML=`<div class="card dkbox">${DK_HTML}<div class="row" style="justify-content:flex-end"><button class="btn pri" data-dkdong="1">Đã hiểu</button></div></div>`;
  d.addEventListener("click",e=>{ if(e.target===d||e.target.closest("[data-dkdong]")) d.remove(); }); document.body.appendChild(d); d.querySelector("[data-dkdong]").focus(); }
// Nhật ký AI phía trình duyệt (bổ sung cho bảng ai_nhat_ky trên máy chủ; bản demo chỉ có bản này).
function aiLog(e){ if(typeof S==="undefined"||!S) return; S.ai_log=S.ai_log||[]; S.ai_log.unshift({ts:Date.now(),...e}); if(S.ai_log.length>300) S.ai_log.length=300; }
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
const CHUNG_TU={bien_lai_chuyen_khoan:"biên lai chuyển khoản",hoa_don_ban_hang:"hóa đơn bán hàng",hoa_don_mua_hang:"hóa đơn mua / nhập hàng",don_hang_san:"đơn hàng trên sàn",tin_nhan:"ảnh chụp tin nhắn",sao_ke:"sao kê",khac:"ảnh khác"};
const TT = {da_ghi:"Đã ghi sổ",cho_duyet:"Chờ duyệt",trung:"Nghi trùng",bo_qua:"Đã bỏ"};
const TT_P = {da_ghi:"p-ok",cho_duyet:"p-warn",trung:"p-bad",bo_qua:"p-mute"};
const TK_MD = {ban_hang:["bán","chốt","đơn","khách ck","khách chuyển","thanh toán đơn","tiền hàng","cod","chuyen tien don","don hang"],
  nhap_hang:["nhập","lấy hàng","mua hàng","tiền ship","phí ship","thuê","điện","nước"],
  ca_nhan:["mẹ gửi","bố gửi","cá nhân","trả nợ","mượn","vay","lì xì","biếu","me gui","bo gui"]};

// ===== Tài khoản: chế độ demo (trong trình duyệt) hoặc Supabase (gửi mail thật) =====
const APP = window.SOSACH_APP || "user";            // "user" | "admin"
const CFG_SB = window.SOSACH_CFG || {};
const CFG_MD = {nganh:"hang_hoa", nguong:1_000_000_000, canh_bao:.8, tu_ghi:.8, nguon:null};
const THUE_NGANH = {hang_hoa:.015, dich_vu:.07, van_tai:.045}; // GTGT + TNCN khấu trừ, cá nhân cư trú (NĐ 117/2025, theo LuatVietnam)
const NGANH = {hang_hoa:"Bán hàng hóa", dich_vu:"Dịch vụ", van_tai:"Vận tải, dịch vụ gắn với hàng hóa"};
const TTK = {cho_xac_nhan:"Chưa xác nhận email", hoat_dong:"Đang hoạt động", khoa:"Đã khóa"};
const TTK_P = {cho_xac_nhan:"p-warn", hoat_dong:"p-ok", khoa:"p-bad"};
let ME = null, HT = null;
const lsGet=(k,d)=>{ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } };
const lsSet=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
const lsDel=k=>{ try{ localStorage.removeItem(k); }catch(e){} };
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
async function bam(mk,muoi){ const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(mk),"PBKDF2",false,["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({name:"PBKDF2",salt:new TextEncoder().encode(muoi),iterations:120000,hash:"SHA-256"},k,256)); }
const ngauNhien=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const maSo=()=>String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,"0");
const chuanEmail=e=>String(e||"").trim().toLowerCase();
const emailHopLe=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
function kiemMk(mk){ if(String(mk).length<8) return "Mật khẩu cần ít nhất 8 ký tự."; if(!/[A-Za-zÀ-ỹ]/.test(mk)||!/\d/.test(mk)) return "Mật khẩu cần có cả chữ và số."; return ""; }
class LoiTK extends Error{ constructor(msg,code){ super(msg); this.code=code||""; } }

const DEMO = {
  async mfaDs(){ return []; }, async mfaBat(){ throw new LoiTK("Bản dùng thử không hỗ trợ."); }, async mfaXacNhan(){}, async mfaTat(){},
  K:{tk:"sosach-v2-tk", ma:"sosach-v2-ma", hop:"sosach-v2-hopthu", ht:"sosach-v2-ht", phien:"sosach-v2-phien-"+APP, so:id=>"sosach-v2-so:"+id},
  async init(){
    const tk=lsGet(this.K.tk,{});
    if(!Object.values(tk).some(a=>a.role==="quan_tri")){ const muoi=ngauNhien(8), id="qt-"+ngauNhien(4);
      tk[id]={id,email:"admin@sosach.vn",ten_ho:"Quản trị hệ thống",role:"quan_tri",trang_thai:"hoat_dong",xac_nhan:true,muoi,bam:await bam("Admin@2026",muoi),tao_luc:new Date().toISOString(),cfg:{}};
      lsSet(this.K.tk,tk); }
    const p=lsGet(this.K.phien,null); if(!p||p.het<Date.now()) return null;
    const a=lsGet(this.K.tk,{})[p.id]; if(!a||a.trang_thai==="khoa"||(APP==="admin"&&a.role!=="quan_tri")){ lsDel(this.K.phien); return null; }
    return this.ho(a); },
  ho(a){ const {bam:_b,muoi:_m,...r}=a; return {...r,cfg:{...CFG_MD,...(a.cfg||{})}}; },
  tim(email){ return Object.values(lsGet(this.K.tk,{})).find(a=>a.email===email); },
  luuTK(a){ const tk=lsGet(this.K.tk,{}); tk[a.id]=a; lsSet(this.K.tk,tk); },
  async guiMa(email,loai){ const ds=lsGet(this.K.ma,{}), cu=ds[email+"|"+loai];
    if(cu&&Date.now()-cu.gui<60e3) throw new LoiTK(`Vui lòng đợi ${Math.ceil((60e3-(Date.now()-cu.gui))/1000)} giây rồi gửi lại.`,"cho");
    const ma=maSo(); ds[email+"|"+loai]={bam:await bam(ma,email),het:Date.now()+10*60e3,gui:Date.now(),sai:0}; lsSet(this.K.ma,ds);
    const hop=lsGet(this.K.hop,[]); hop.unshift({den:email,luc:new Date().toLocaleString("vi-VN"),tieu_de:loai==="dang_ky"?"Mã xác nhận đăng ký Sổ Sách AI":"Mã đặt lại mật khẩu Sổ Sách AI",ma}); lsSet(this.K.hop,hop.slice(0,30)); },
  async kiemMa(email,loai,ma){ const ds=lsGet(this.K.ma,{}), r=ds[email+"|"+loai];
    if(!r) throw new LoiTK("Chưa có mã nào được gửi tới email này. Bấm Gửi lại mã.");
    if(r.het<Date.now()) throw new LoiTK("Mã đã hết hạn (10 phút). Bấm Gửi lại mã.");
    if(r.sai>=5) throw new LoiTK("Nhập sai quá 5 lần. Bấm Gửi lại mã để nhận mã mới.");
    if(await bam(String(ma).trim(),email)!==r.bam){ r.sai++; lsSet(this.K.ma,ds); throw new LoiTK(`Mã không đúng. Còn ${5-r.sai} lần thử.`); }
    delete ds[email+"|"+loai]; lsSet(this.K.ma,ds); },
  async dangKy({email,mk,ten}){ if(this.tim(email)?.trang_thai&&this.tim(email).xac_nhan) throw new LoiTK("Email này đã có tài khoản. Hãy đăng nhập hoặc dùng Quên mật khẩu.");
    const muoi=ngauNhien(8), cu=this.tim(email), id=cu?cu.id:"u-"+ngauNhien(6);
    this.luuTK({id,email,ten_ho:ten,role:"nguoi_ban",trang_thai:"cho_xac_nhan",xac_nhan:false,muoi,bam:await bam(mk,muoi),tao_luc:cu?.tao_luc||new Date().toISOString(),cfg:{}});
    await this.guiMa(email,"dang_ky"); },
  async guiLai(email,loai){ if(!this.tim(email)) return; await this.guiMa(email,loai); },
  async xacNhan(email,ma){ await this.kiemMa(email,"dang_ky",ma); const a=this.tim(email); a.xac_nhan=true; if(a.trang_thai==="cho_xac_nhan") a.trang_thai="hoat_dong"; this.luuTK(a); return this.moPhien(a); },
  moPhien(a){ a.dang_nhap_cuoi=new Date().toISOString(); this.luuTK(a); lsSet(this.K.phien,{id:a.id,het:Date.now()+7*864e5}); return this.ho(a); },
  async dangNhap(email,mk){ const a=this.tim(email);
    if(!a||await bam(mk,a.muoi)!==a.bam) throw new LoiTK("Email hoặc mật khẩu không đúng.");
    if(!a.xac_nhan) throw new LoiTK("Tài khoản chưa xác nhận email.","chua_xac_nhan");
    if(a.trang_thai==="khoa") throw new LoiTK("Tài khoản đã bị khóa. Liên hệ quản trị viên.","khoa");
    if(APP==="admin"&&a.role!=="quan_tri") throw new LoiTK("Tài khoản này không có quyền quản trị.","khong_quyen");
    return this.moPhien(a); },
  async quenMk(email){ const a=this.tim(email); if(a) await this.guiMa(email,"quen"); },
  async datLaiMk(email,ma,mk){ await this.kiemMa(email,"quen",ma); const a=this.tim(email); a.muoi=ngauNhien(8); a.bam=await bam(mk,a.muoi); if(!a.xac_nhan){ a.xac_nhan=true; if(a.trang_thai==="cho_xac_nhan") a.trang_thai="hoat_dong"; } this.luuTK(a); },
  async doiMk(cu,moi){ const a=lsGet(this.K.tk,{})[ME.id]; if(await bam(cu,a.muoi)!==a.bam) throw new LoiTK("Mật khẩu hiện tại không đúng."); a.muoi=ngauNhien(8); a.bam=await bam(moi,a.muoi); this.luuTK(a); },
  async dangXuat(){ lsDel(this.K.phien); },
  async taiSo(){ return lsGet(this.K.so(ME.id),null); },
  luuSo(s){ lsSet(this.K.so(ME.id),s); }, async luuNgaySo(s){ lsSet(this.K.so(ME.id),s); },
  async taiHT(){ return lsGet(this.K.ht,null); },
  async luuHT(h){ lsSet(this.K.ht,h); },
  async dsTaiKhoan(){ return Object.values(lsGet(this.K.tk,{})).map(a=>this.ho(a)).sort((x,y)=>(y.tao_luc||"").localeCompare(x.tao_luc||"")); },
  async capNhatTK(id,patch){ const tk=lsGet(this.K.tk,{}); if(!tk[id]) throw new LoiTK("Không tìm thấy tài khoản."); Object.assign(tk[id],patch); lsSet(this.K.tk,tk); },
  async soLieuCua(id){ return lsGet(this.K.so(id),null); },
  hopThu(email){ return lsGet(this.K.hop,[]).filter(m=>!email||m.den===email); }
};

let SB=null;
const SUPA = {
  async init(){
    if(!window.supabase){ await new Promise((ok,loi)=>{ const s=document.createElement("script"); s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"; s.onload=ok; s.onerror=()=>loi(new Error("Không tải được thư viện Supabase")); document.head.appendChild(s); }); }
    SB=window.supabase.createClient(CFG_SB.supabaseUrl,CFG_SB.supabaseAnonKey,{auth:{persistSession:true,storageKey:"sosach-sb-"+APP}});
    const {data}=await SB.auth.getSession(); if(!data.session) return null;
    if(await this.can2Lop()){ AV.mode="2lop"; AV.email=data.session.user.email||""; return null; }
    try{ return await this.hoSo(data.session.user); }catch(e){ await SB.auth.signOut(); return null; } },
  loi(e){ const m=(e&&e.message)||String(e); const map=[[/Invalid login credentials/i,"Email hoặc mật khẩu không đúng."],[/Email not confirmed/i,"Tài khoản chưa xác nhận email."],[/User already registered/i,"Email này đã có tài khoản. Hãy đăng nhập hoặc dùng Quên mật khẩu."],[/expired|invalid/i,"Mã không đúng hoặc đã hết hạn."],[/rate limit|security purposes/i,"Gửi quá nhiều lần. Vui lòng đợi một lúc rồi thử lại."],[/Password should be/i,"Mật khẩu chưa đủ mạnh theo cấu hình máy chủ."]];
    for(const [r,v] of map) if(r.test(m)) return new LoiTK(v,/not confirmed/i.test(m)?"chua_xac_nhan":""); return new LoiTK(m); },
  async hoSo(user){ const {data,error}=await SB.from("profiles").select("*").eq("id",user.id).single(); if(error) throw this.loi(error);
    if(data.trang_thai==="khoa"){ await SB.auth.signOut(); throw new LoiTK("Tài khoản đã bị khóa. Liên hệ quản trị viên.","khoa"); }
    if(APP==="admin"&&data.role!=="quan_tri"){ await SB.auth.signOut(); throw new LoiTK("Tài khoản này không có quyền quản trị.","khong_quyen"); }
    return {...data,xac_nhan:!!user.email_confirmed_at,cfg:{...CFG_MD,...(data.cfg||{})}}; },
  async dangKy({email,mk,ten}){ const {data,error}=await SB.auth.signUp({email,password:mk,options:{data:{ten_ho:ten}}}); if(error) throw this.loi(error);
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
  async mfaTat(id){ const {error}=await SB.auth.mfa.unenroll({factorId:id}); if(error) throw this.loi(error); },
  async guiLai(email,loai){ const r=loai==="dang_ky"?await SB.auth.resend({type:"signup",email}):await SB.auth.resetPasswordForEmail(email); if(r.error) throw this.loi(r.error); },
  async xacNhan(email,ma){ let r=await SB.auth.verifyOtp({email,token:String(ma).trim(),type:"email"}); if(r.error) r=await SB.auth.verifyOtp({email,token:String(ma).trim(),type:"signup"}); if(r.error) throw this.loi(r.error); return this.sauDangNhap(r.data.user); },
  async sauDangNhap(user){ const me=await this.hoSo(user); await SB.from("profiles").update({dang_nhap_cuoi:new Date().toISOString()}).eq("id",user.id); return me; },
  async dangNhap(email,mk){ const {data,error}=await SB.auth.signInWithPassword({email,password:mk}); if(error) throw this.loi(error); if(await this.can2Lop()) return {can2lop:true}; return this.sauDangNhap(data.user); },
  async quenMk(email){ const {error}=await SB.auth.resetPasswordForEmail(email); if(error) throw this.loi(error); },
  async datLaiMk(email,ma,mk){ const r=await SB.auth.verifyOtp({email,token:String(ma).trim(),type:"recovery"}); if(r.error) throw this.loi(r.error); const u=await SB.auth.updateUser({password:mk}); if(u.error) throw this.loi(u.error); await SB.auth.signOut(); },
  async doiMk(cu,moi){ const r=await SB.auth.signInWithPassword({email:ME.email,password:cu}); if(r.error) throw new LoiTK("Mật khẩu hiện tại không đúng."); const u=await SB.auth.updateUser({password:moi}); if(u.error) throw this.loi(u.error); },
  async dangXuat(){ await SB.auth.signOut(); },
  // Lưu sổ có kiểm phiên bản (cột cap_nhat): thiết bị chỉ ghi được khi sổ trên máy chủ đúng là bản nó đã tải về.
  // Thiết bị khác vừa lưu thì hàm luu_so trả ok=false, web tải bản mới nhất thay vì ghi đè (10/12/2026).
  _cn:null, _t:null, _q:Promise.resolve(),
  async taiSo(){ const {data}=await SB.from("so_lieu").select("data,cap_nhat").eq("user_id",ME.id).maybeSingle(); this._cn=data?data.cap_nhat:null; return data?data.data:null; },
  _ghi(snap){ return this._q=this._q.then(async()=>{ const {data,error}=await SB.rpc("luu_so",{p_data:snap,p_cu:this._cn}); if(error){ toast("Chưa lưu được lên máy chủ: "+error.message); return false; }
      if(data&&data.ok){ this._cn=data.cap_nhat; return true; } await xungDotSo(); return false; }).catch(e=>{ toast("Chưa lưu được lên máy chủ: "+(e.message||e)); return false; }); },
  luuSo(s){ clearTimeout(this._t); const snap=JSON.parse(JSON.stringify(s)); this._t=setTimeout(()=>{ this._t=null; this._ghi(snap); },800); },
  async luuNgaySo(s){ clearTimeout(this._t); this._t=null; if(!await this._ghi(JSON.parse(JSON.stringify(s)))) throw new Error("sổ vừa thay đổi trên thiết bị khác"); },
  async kiemMoi(){ if(this._t||!ME) return; await this._q; const {data}=await SB.from("so_lieu").select("cap_nhat").eq("user_id",ME.id).maybeSingle();
    if(data&&data.cap_nhat&&(!this._cn||new Date(data.cap_nhat).getTime()!==new Date(this._cn).getTime())) await taiLaiSo("Sổ vừa được cập nhật từ thiết bị khác, mình đã tải bản mới nhất.",5000); },
  // Nhật ký quản trị nằm ở dòng 'nhat_ky' riêng, chỉ quản trị viên đọc được (RLS); người bán chỉ đọc dòng 'chung'.
  async taiHT(){ const {data}=await SB.from("he_thong").select("khoa,value").in("khoa",["chung","nhat_ky"]); const c=(data||[]).find(r=>r.khoa==="chung"), n=(data||[]).find(r=>r.khoa==="nhat_ky");
    if(!c) return null; const v={...c.value}; v.log=n&&n.value&&Array.isArray(n.value.log)?n.value.log:(Array.isArray(c.value.log)?c.value.log:[]); return v; },
  async luuHT(h){ const {log:lg,...chung}=h; const {error}=await SB.from("he_thong").upsert([{khoa:"chung",value:chung},{khoa:"nhat_ky",value:{log:lg||[]}}]); if(error) throw this.loi(error); },
  async dsTaiKhoan(){ const {data,error}=await SB.from("profiles").select("*").order("tao_luc",{ascending:false}); if(error) throw this.loi(error); return data.map(a=>({...a,cfg:{...CFG_MD,...(a.cfg||{})}})); },
  async capNhatTK(id,patch){ const {error}=await SB.from("profiles").update(patch).eq("id",id); if(error) throw this.loi(error); },
  async soLieuCua(id){ const {data}=await SB.from("so_lieu").select("data").eq("user_id",id).maybeSingle(); return data?data.data:null; },
  hopThu(){ return []; },
  async nhatKyAI(){ const {data,error}=await SB.from("ai_nhat_ky").select("luc,ham,che_do,user_id,model,ms,ket_qua,so_gd,tin_cay_tb,diem_injection,dau_hieu,trich").order("luc",{ascending:false}).limit(500); if(error) throw this.loi(error); return data||[]; },
  async dongYDK(ver){ await SB.from("profiles").update({dieu_khoan_phien_ban:ver,dieu_khoan_luc:new Date().toISOString()}).eq("id",ME.id); }
};
const AUTH = (!window.SOSACH_DEMO&&CFG_SB.supabaseUrl&&CFG_SB.supabaseAnonKey)?SUPA:DEMO;
const LA_DEMO = AUTH===DEMO;
const LUAT_MD=[{"ten": "01-NQ-198-2025-QH15-bo-thue-khoan", "text": "Nghị quyết 198/2025/QH15 của Quốc hội về một số cơ chế, chính sách đặc biệt phát triển kinh tế tư nhân. Trích phần liên quan hộ kinh doanh. Nguồn tóm tắt: einvoice.vn, \"Từ 01/01/2026, hộ và cá nhân kinh doanh tính thuế thế nào khi bỏ thuế khoán?\" (16/3/2026), https://einvoice.vn/tin-tuc/hkd-tinh-thue-khi-bo-thue-khoan. Cần đối chiếu văn bản gốc trên vanban.chinhphu.vn.\n\nĐiều 10 (theo nguồn trên): từ ngày 01/01/2026, hộ kinh doanh và cá nhân kinh doanh chấm dứt áp dụng phương pháp thuế khoán và không còn nộp lệ phí môn bài. Hộ, cá nhân kinh doanh chuyển sang tự kê khai, tự xác định số thuế và tự nộp thuế.\n\nÝ nghĩa với người bán online: từ năm 2026 không còn mức thuế khoán cố định do cơ quan thuế ấn định. Người bán phải tự theo dõi doanh thu thực tế (sổ sách, hóa đơn) để xác định mình thuộc nhóm doanh thu nào và nghĩa vụ kê khai tương ứng."}, {"ten": "02-Luat-thue-TNCN-109-2025-QH15", "text": "Luật Thuế thu nhập cá nhân (sửa đổi) số 109/2025/QH15, Quốc hội khóa XV thông qua tại Kỳ họp thứ 10, gồm 4 chương 30 điều. Hiệu lực 01/7/2026; các quy định về thu nhập từ kinh doanh và tiền lương, tiền công áp dụng từ kỳ tính thuế năm 2026. Nguồn: LuatVietnam \"Điểm mới của Luật Thuế thu nhập cá nhân sửa đổi 2025\" (15/12/2025), https://luatvietnam.vn/thue-phi-le-phi/diem-moi-cua-luat-thue-thu-nhap-ca-nhan-sua-doi-2025-565-105902-article.html; Cổng Xây dựng chính sách, Chính phủ (08/01/2026), https://xaydungchinhsach.chinhphu.vn/thong-nhat-ho-kinh-doanh-co-doanh-thu-den-500-trieu-dong-nam-khong-phai-nop-thue-119251210100204058.htm.\n\nNgưỡng không phải nộp thuế: hộ kinh doanh, cá nhân kinh doanh có doanh thu năm từ 500 triệu đồng trở xuống không phải nộp thuế thu nhập cá nhân. Ngưỡng không chịu thuế giá trị gia tăng cũng được nâng lên 500 triệu đồng/năm.\n\nDoanh thu trên 500 triệu đến 3 tỷ đồng/năm: người nộp thuế được chọn một trong hai cách tính thuế TNCN. Cách 1: lấy phần doanh thu vượt 500 triệu đồng nhân tỷ lệ % theo ngành. Cách 2: lấy thu nhập tính thuế (doanh thu trừ chi phí hợp lý) nhân thuế suất 15%.\n\nDoanh thu trên 3 tỷ đến 50 tỷ đồng/năm: thuế TNCN bằng thu nhập tính thuế (doanh thu trừ chi phí) nhân thuế suất 17%. Doanh thu trên 50 tỷ đồng/năm: thuế suất 20%. Các mức 15%, 17%, 20% tương đương thuế suất thuế thu nhập doanh nghiệp theo Luật Thuế TNDN số 67/2025/QH15.\n\nTỷ lệ thuế TNCN tính trên doanh thu (áp dụng cho cách 1): phân phối, cung cấp hàng hóa 0,5%; sản xuất, vận tải, dịch vụ gắn với hàng hóa, xây dựng có bao thầu nguyên vật liệu 1,5%; dịch vụ, xây dựng không bao thầu nguyên vật liệu 2%; cho thuê tài sản, đại lý bảo hiểm, đại lý xổ số, đại lý bán hàng đa cấp 5%; nội dung thông tin số (trò chơi, phim, ảnh, nhạc, quảng cáo số) 5%; hoạt động kinh doanh khác 1%.\n\nCho thuê bất động sản (trừ kinh doanh lưu trú): thuế TNCN 5% trên phần doanh thu vượt 500 triệu đồng/năm.\n\nThu nhập từ tiền lương, tiền công: biểu thuế lũy tiến còn 5 bậc với thuế suất 5%, 10%, 20%, 30%, 35%. Theo tháng: đến 10 triệu đồng 5%; trên 10 đến 30 triệu 10%; trên 30 đến 60 triệu 20%; trên 60 đến 100 triệu 30%; trên 100 triệu 35%. Giảm trừ gia cảnh 15,5 triệu đồng/tháng cho bản thân và 6,2 triệu đồng/tháng cho mỗi người phụ thuộc (Nghị quyết 110/2025/UBTVQH15)."}, {"ten": "03-ND-68-2026-ND-CP-thue-ho-kinh-doanh", "text": "Nghị định 68/2026/NĐ-CP ngày 05/3/2026 của Chính phủ quy định về chính sách thuế và quản lý thuế đối với hộ kinh doanh, cá nhân kinh doanh. Người ký: Hồ Đức Phớc. Đăng Công báo số 152 ngày 19/3/2026. Gồm 5 chương 19 điều. Hiệu lực kể từ ngày ký 05/3/2026 (Điều 19). Nguồn: Công báo Chính phủ https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-68-2026-nd-cp-469047.htm (thông tin văn bản); tóm tắt nội dung từ LuatVietnam https://luatvietnam.vn/tin-van-ban-moi/da-co-nghi-dinh-68-2026-nd-cp-ve-chinh-sach-thue-cho-ho-kinh-doanh-186-107467-article.html, einvoice.vn và Cổng thông tin tỉnh Lai Châu. Chưa đọc được toàn văn gốc, cần đối chiếu.\n\nCấu trúc: Chương II gồm Điều 3 (thuế GTGT), Điều 4 (thuế TNCN), Điều 5 (doanh thu để tính thuế TNCN), Điều 6 (chi phí được trừ), Điều 7 (các khoản thuế khác). Chương III gồm Điều 8 (nguyên tắc khai thuế và sử dụng hóa đơn), Điều 9 (hộ mới ra kinh doanh), Điều 10 (hộ có doanh thu trên 500 triệu đồng), quy định khai thuế, khấu trừ thuế với kinh doanh trên nền tảng thương mại điện tử, nền tảng số, và Điều 12 (xử lý tiền thuế). Điều 18 là điều khoản chuyển tiếp.\n\nThuế GTGT (Điều 3): doanh thu năm không vượt quá 500 triệu đồng thì không thuộc diện nộp thuế GTGT. Trên 500 triệu đồng thì tính thuế GTGT theo phương pháp trực tiếp: doanh thu nhân tỷ lệ % theo Luật Thuế GTGT số 48/2024/QH15 và văn bản hướng dẫn.\n\nThuế TNCN (Điều 4): cá nhân cư trú có tổng doanh thu trong năm từ 500 triệu đồng trở xuống không phải nộp thuế TNCN. Doanh thu trên 500 triệu đến 3 tỷ đồng: tính theo tỷ lệ trên doanh thu, hoặc được chọn tính theo thu nhập tính thuế. Doanh thu trên 3 tỷ đồng: bắt buộc tính theo thu nhập tính thuế (doanh thu trừ chi phí được trừ). Cho thuê bất động sản ở nhiều nơi: tổng mức được trừ 500 triệu đồng/năm.\n\nHộ có doanh thu từ 500 triệu đồng trở xuống tuy không phải nộp thuế GTGT, TNCN nhưng vẫn phải thông báo doanh thu thực tế phát sinh trong năm cho cơ quan thuế (theo einvoice.vn).\n\nHóa đơn điện tử (Điều 8 khoản 5, theo einvoice.vn https://einvoice.vn/tin-tuc/nghi-dinh-68-hkd-doanh-thu-tu-1-ty-dong-phai-dung-hoa-don-dien-tu): điểm a, hộ, cá nhân kinh doanh có doanh thu hằng năm từ 1 tỷ đồng trở lên phải sử dụng hóa đơn điện tử khi bán hàng hóa, cung cấp dịch vụ. Điểm b, doanh thu trên 500 triệu đến dưới 1 tỷ đồng chưa bắt buộc. Điểm c, phải đăng ký sử dụng hóa đơn điện tử trong 30 ngày kể từ ngày cuối kỳ tính thuế có doanh thu lũy kế đạt từ 1 tỷ đồng.\n\nKinh doanh trên sàn thương mại điện tử, nền tảng số: tổ chức quản lý sàn, nền tảng có chức năng thanh toán thực hiện khấu trừ, kê khai và nộp thay số thuế đã khấu trừ của hộ, cá nhân bán hàng trên sàn. Các nguồn tóm tắt chưa nêu tỷ lệ khấu trừ cụ thể trong Nghị định 68."}, {"ten": "04-TT-152-2025-TT-BTC-so-ke-toan", "text": "Thông tư 152/2025/TT-BTC ngày 31/12/2025 của Bộ Tài chính hướng dẫn chế độ kế toán cho hộ kinh doanh, cá nhân kinh doanh. Hiệu lực 01/01/2026, thay thế Thông tư 88/2021/TT-BTC. Nguồn tóm tắt: Vimextech (07/01/2026) https://vimextech.com/tom-luoc-thong-tu-so-152-2025-tt-btc-ngay-31-12-2025-cho-che-do-ke-toan-moi-cho-ho-kinh-doanh-va-ca-nhan-kinh-doanh; đối chiếu einvoice.vn. Cần đối chiếu văn bản gốc.\n\nHộ không phải nộp thuế GTGT, TNCN (doanh thu năm từ 500 triệu đồng trở xuống): ghi Sổ doanh thu bán hàng hóa, dịch vụ mẫu S1a-HKD, dùng để theo dõi doanh thu và thông báo doanh thu với cơ quan thuế.\n\nHộ nộp thuế GTGT và TNCN theo tỷ lệ % trên doanh thu: ghi sổ mẫu S2a-HKD, theo dõi doanh thu theo từng nhóm ngành nghề có cùng tỷ lệ thuế.\n\nHộ nộp thuế GTGT theo tỷ lệ trên doanh thu và thuế TNCN theo thu nhập tính thuế (doanh thu trừ chi phí), gồm cả hộ trên 3 tỷ đồng: ghi 4 sổ. S2b-HKD sổ doanh thu bán hàng hóa, dịch vụ theo nhóm ngành; S2c-HKD sổ chi tiết doanh thu, chi phí; S2d-HKD sổ chi tiết vật liệu, dụng cụ, sản phẩm, hàng hóa (nhập, xuất, tồn, đơn giá xuất theo bình quân gia quyền); S2e-HKD sổ chi tiết tiền (tiền mặt, tiền gửi không kỳ hạn).\n\nHộ có thêm nghĩa vụ thuế khác (thuế tiêu thụ đặc biệt, tài nguyên, bảo vệ môi trường, sử dụng đất, xuất nhập khẩu): ghi thêm sổ S3a-HKD.\n\nỨng dụng trong Sổ Sách AI: sổ doanh thu – chi phí của ứng dụng bám theo mẫu S1a-HKD. Khi doanh thu vượt 500 triệu đồng, người bán cần chuyển sang sổ S2a-HKD hoặc bộ 4 sổ S2b đến S2e tùy cách tính thuế đã chọn."}, {"ten": "05-ND-117-2025-ND-CP-san-TMDT-khau-tru", "text": "Nghị định 117/2025/NĐ-CP của Chính phủ về quản lý thuế đối với hoạt động kinh doanh trên nền tảng thương mại điện tử, nền tảng số. Hiệu lực 01/7/2025. Nguồn: LuatVietnam https://luatvietnam.vn/thue-phi-le-phi/ho-ca-nhan-kinh-doanh-online-bi-khau-tru-thue-bao-nhieu-565-102490-article.html; HTV Doanh nhân Sài Gòn (20/01/2026) https://htv.vn/doanhnhansaigon/quy-dinh-moi-ve-thue-voi-nguoi-ban-hang-tren-san-thuong-mai-dien-tu-tu-2026-332145.html. Lưu ý: chưa xác minh được Nghị định 117 có được sửa đổi sau khi Nghị định 68/2026/NĐ-CP ban hành hay không.\n\nTừ 01/7/2025, sàn thương mại điện tử và nền tảng số có chức năng thanh toán (ví dụ Shopee, TikTok Shop, Lazada) khấu trừ, kê khai và nộp thay thuế GTGT và thuế TNCN cho hộ, cá nhân bán hàng trên sàn, tính trên doanh thu từng giao dịch.\n\nTỷ lệ khấu trừ thuế GTGT: hàng hóa 1%; vận tải và dịch vụ gắn với hàng hóa 3%; dịch vụ 5%. Tỷ lệ khấu trừ thuế TNCN với cá nhân cư trú: hàng hóa 0,5%; vận tải và dịch vụ gắn với hàng hóa 1,5%; dịch vụ 2%. Với cá nhân không cư trú: 1%, 2% và 5% tương ứng. Bán hàng hóa trên sàn tổng cộng bị khấu trừ 1,5% doanh thu. Nếu sàn không xác định được là hàng hóa hay dịch vụ thì áp mức cao nhất.\n\nKhoản thuế sàn đã khấu trừ và nộp thay thì người bán không phải kê khai lại cho phần doanh thu đó; hóa đơn do sàn phát hành thay. Doanh thu bán ngoài sàn (Facebook, Zalo, website riêng, tại quầy, tiền mặt) người bán vẫn tự kê khai.\n\nTheo HTV (bài đăng trước khi Nghị định 68/2026 ban hành): người bán có tổng doanh thu cả năm dưới 500 triệu đồng thì số thuế sàn đã khấu trừ sẽ được hoàn theo quy định. Chưa có điều khoản cụ thể, cần hỏi cơ quan thuế quản lý.\n\nỨng dụng trong Sổ Sách AI: phần doanh thu sàn đã khấu trừ được ghi tách riêng trên sổ và bảng đối soát. Tiền sàn chuyển về tài khoản ngân hàng không được cộng lại vào doanh thu lần thứ hai."}, {"ten": "06-Thong-bao-85-TB-CT-lich-ke-khai", "text": "Thông báo 85/TB-CT ngày 29/01/2026 của Cục Thuế, tài liệu hướng dẫn hộ kinh doanh, cá nhân kinh doanh kê khai, nộp thuế từ năm 2026. Đây là tài liệu tuyên truyền, không phải nghị định. Nguồn tóm tắt: Fast.com.vn https://fast.com.vn/nong-nghi-dinh-68-2026-nd-cp-ve-quan-ly-thue-doi-voi-ho-kinh-doanh-moi-nhat-2026/; Nhanh.vn; einvoice.vn. Cần đối chiếu bản gốc.\n\nNhóm doanh thu từ 500 triệu đồng/năm trở xuống: khai doanh thu 1 lần/năm, hạn 31/01 năm sau. Riêng năm 2026 khai 2 lần, hạn 31/7/2026 và 31/01/2027. Nếu trong năm doanh thu thực tế vượt 500 triệu đồng thì khai, nộp thuế từ quý phát sinh vượt ngưỡng. Nhóm này được khuyến khích dùng hóa đơn điện tử, ghi sổ S1a-HKD.\n\nNhóm doanh thu trên 500 triệu đến 3 tỷ đồng/năm: khai thuế GTGT và TNCN theo quý. Nếu chọn nộp TNCN theo thu nhập tính thuế thì tạm nộp theo quý cùng hồ sơ thuế GTGT và quyết toán thuế TNCN năm chậm nhất ngày 31/3 năm sau. Bắt buộc hóa đơn điện tử khi doanh thu từ 1 tỷ đồng trở lên.\n\nNhóm doanh thu trên 3 tỷ đến 50 tỷ đồng/năm: thuế GTGT khai theo quý; thuế TNCN tạm nộp theo quý, quyết toán chậm nhất 31/3 năm sau. Bắt buộc hóa đơn điện tử, ghi bộ sổ S2b đến S2e-HKD.\n\nNhóm doanh thu trên 50 tỷ đồng/năm: thuế GTGT khai theo tháng; thuế TNCN tạm nộp theo tháng, quyết toán chậm nhất 31/3 năm sau. Bắt buộc hóa đơn điện tử.\n\nTỷ lệ thuế GTGT tính trên doanh thu với hộ trên 500 triệu đồng (theo einvoice.vn, chưa đối chiếu văn bản gốc): phân phối, cung cấp hàng hóa 1%; sản xuất, vận tải, dịch vụ gắn với hàng hóa, xây dựng có bao thầu nguyên vật liệu 3%; dịch vụ, xây dựng không bao thầu nguyên vật liệu 5%; cho thuê tài sản, đại lý 5%; hoạt động khác 2%."}, {"ten": "07-ND-141-2026-nang-nguong-1-ty", "text": "Nghị định 141/2026/NĐ-CP ngày 29/4/2026 của Chính phủ, sửa đổi Nghị định 68/2026/NĐ-CP, áp dụng từ 01/01/2026. Nguồn tóm tắt: plo.vn, amis.misa.vn, chưa đối chiếu toàn văn.\n\nNâng ngưỡng doanh thu không phải nộp thuế: hộ kinh doanh, cá nhân kinh doanh có doanh thu năm từ 1 tỷ đồng trở xuống không phải nộp thuế GTGT và thuế TNCN (trước đây là 500 triệu đồng theo Luật Thuế TNCN 109/2025/QH15). Mốc 500 triệu trong các văn bản cũ được thay bằng 1 tỷ.\n\nHộ có doanh thu năm từ 1 tỷ đồng trở xuống ghi Sổ doanh thu bán hàng hóa, dịch vụ mẫu S1a-HKD (Thông tư 152/2025/TT-BTC). Hộ trên 1 tỷ đồng nộp thuế theo phương pháp tỷ lệ trên doanh thu hoặc lấy doanh thu trừ chi phí, ghi các mẫu sổ S2 tương ứng và bắt buộc dùng hóa đơn điện tử."}];
function moiHT(){ return {tk:JSON.parse(JSON.stringify(TK_MD)),legal:LA_DEMO?JSON.parse(JSON.stringify(LUAT_MD)):[],log:[]}; }

// ===== Trạng thái (sổ riêng của từng tài khoản) =====
let S;
function moi(){ return {tx:[],nextId:1,cfg:{ten:"",nguong:NGUONG_MD},
  nhac:[{id:1,nd:"Thông báo doanh thu năm 2026 với cơ quan thuế (hạn theo nguồn thứ cấp, cần đối chiếu)",han:"2027-01-31",xong:false}],
  log:[],chat:[{me:false,t:"Chào bạn! Gửi mình tin nhắn chốt đơn hoặc ghi chú, mỗi dòng một giao dịch. Ví dụ: <i>bán 2 áo 300k tiền mặt</i>. Khoản nào không chắc, mình sẽ hỏi lại."}],
  hoi:[],heso:1,kn:{},dongbo:[]};}
function luu(){ if(APP==="admin"){ if(HT) AUTH.luuHT(HT).catch(e=>toast(e.message)); return; } if(ME&&S) AUTH.luuSo(S); }
const HOM_NAY = (()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate());})();
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const pIso = s => {const [y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d);};
const vn = s => s.split("-").reverse().join("/");
const tien = x => Math.round(x||0).toLocaleString("vi-VN")+" đ";
const gon = x => { x=Math.round(x||0); const a=Math.abs(x);
  if(a>=1e9) return (x/1e9).toFixed(2).replace(/\.?0+$/,"").replace(".",",")+" tỷ";
  if(a>=1e6) return (x/1e6).toFixed(1).replace(/\.0$/,"").replace(".",",")+" tr";
  if(a>=1e3) return Math.round(x/1e3)+"k"; return String(x); };
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pill = (t,c) => `<span class="pill ${c}">${esc(t)}</span>`;
function log(hd,ct){ if(APP==="admin") return logHT(hd,ct); S.log.unshift({t:new Date().toLocaleString("vi-VN"),ts:Date.now(),vt:"nguoi_ban",ai:ME&&ME.email,hd,ct:ct?JSON.stringify(ct):""}); S.log=S.log.slice(0,400); }
function toast(m,ms){ const d=document.createElement("div"); d.className="toast"; d.textContent=m; document.body.appendChild(d); setTimeout(()=>d.remove(),ms||2200); }

// ===== Đọc giao dịch (bản chuyển từ core/extractor.py) =====
function docSoTien(v){
  const t=v.toLowerCase(); let m;
  if((m=t.match(/(\d+)\s*(?:triệu|củ|tr)(?!\p{L})\s*(\d{1,3})?(?!\d)/u))){ let x=+m[1]*1e6; if(m[2]) x+=+m[2].padEnd(3,"0")*1000; return x; }
  if((m=t.match(/(\d+(?:[.,]\d+)?)\s*(?:nghìn|ngàn|ng|k)(?!\p{L})/u))) return Math.round(parseFloat(m[1].replace(",","."))*1000);
  if((m=t.match(/\d{1,3}(?:[.,]\d{3})+/))) return +m[0].replace(/[.,]/g,"");
  if((m=t.match(/(?<![\d*])\d{4,9}(?![\d*])/))) return +m[0];
  if((m=t.match(/(?:gửi|gui|ck|chuyển|chuyen|trả|tra)\s+(?:(?:c|chị|chi|a|anh|e|em|shop)\s+)?(\d{2,3})(?![\d.,])/u))) return +m[1]*1000;
  return null;
}
function docNgay(v, md){
  const m=v.match(/\b(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?\b/);
  if(m){ const d=new Date(+(m[3]||md.getFullYear()), +m[2]-1, +m[1]); if(d.getDate()==+m[1]) return iso(d); }
  return iso(md);
}
function phanLoai(v){ const t=v.toLowerCase(), tb=bodau(v), khongDau=(t===tb);
  if(!khongDau){ const h=["ca_nhan","nhap_hang","ban_hang"].filter(l=>(HT.tk[l]||[]).some(k=>k&&t.includes(k))); if(h.length===1) return [h[0],.85]; if(h.length>1) return ["khac",.45]; }
  // Nội dung chuyển khoản thường không dấu: "vay" có thể là váy hoặc vay tiền. Khớp nhiều nhóm thì hỏi lại.
  const hit=["ca_nhan","nhap_hang","ban_hang"].filter(l=>(HT.tk[l]||[]).some(k=>k&&new RegExp("(^|[^a-z0-9])"+bodau(k).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"($|[^a-z0-9])").test(tb)));
  if(hit.length===1) return [hit[0],.85]; if(hit.length>1) return ["khac",.45];
  const nd=bodau(lamSachND(v)), b=KW_BAN.test(nd), c=KW_CN.test(nd);
  if(b&&!c) return ["ban_hang",.85]; if(c&&!b) return ["ca_nhan",.85]; if(b&&c) return ["khac",.45];
  return ["khac",.4]; }
function docQuyTac(text, md, nguon="tin_nhan"){
  const kq=[];
  for(let dong of text.split(/\n/)){ dong=dong.trim(); if(!dong) continue;
    const bo=dong.replace(/\b\d{1,2}\/\d{1,2}(?:\/\d{4})?\b/g," ");
    const x=docSoTien(bo); if(x==null) continue;
    let [loai,tc]=phanLoai(dong); let st=x;
    if(LA_HOAN(dong)){ loai="ban_hang"; tc=.9; st=-x; }
    const ng=/tiền mặt|tien mat|\btm\b/i.test(dong)?"tien_mat":nguon;
    kq.push({ngay:docNgay(dong,md),so_tien:st,loai,nguon:ng,mo_ta:dong.slice(0,200),tc,phi:0,thue:0,kenh:doanKenh(dong)});
  }
  return kq;
}
// ===== Đọc bằng AI (Gemini qua hàm máy chủ Supabase "doc-giao-dich") =====
// Khóa Gemini nằm ở máy chủ (secret gemini_API), trang web chỉ gửi tin nhắn. AI chỉ đọc và phân loại,
// mọi phép cộng dồn và cảnh báo ngưỡng vẫn do code thường tính. AI lỗi thì quay về bộ quy tắc ở trên.
const AI_URL = CFG_SB.supabaseUrl ? CFG_SB.supabaseUrl.replace(/\/$/,"")+"/functions/v1/"+(window.SOSACH_AI_FN||"doc-giao-dich") : "";
async function veAI(){ // vé gọi hàm: phiên đăng nhập thật nếu có, không thì khóa anon (bản dùng thử)
  try{ if(!LA_DEMO&&SB){ const {data}=await SB.auth.getSession(); if(data&&data.session) return data.session.access_token; } }catch(e){}
  return CFG_SB.supabaseAnonKey; }
async function docBangAI(text, md, anh){
  if(!AI_URL||!CFG_SB.supabaseAnonKey) throw new Error("chưa cấu hình máy chủ AI");
  const ve=await veAI(), ctl=new AbortController(), hen=setTimeout(()=>ctl.abort(),anh?45000:25000);
  try{
    const lr=loaiRieng().map(x=>({ten:x.ten,nhom:x.nhom}));
    const r=await fetch(AI_URL,{method:"POST",signal:ctl.signal,headers:{"Content-Type":"application/json","Authorization":"Bearer "+ve,"apikey":CFG_SB.supabaseAnonKey},body:JSON.stringify({text,hom_nay:iso(md),loai_rieng:lr,...(anh?{image:anh.data,mime:anh.mime}:{})})});
    const d=await r.json().catch(()=>({}));
    if(!r.ok||!d.ok){ aiLog({ham:"doc-giao-dich",che_do:anh?"anh":"tin_nhan",ket_qua:d.het_luot?"het_luot":"loi",loi:String(d.loi||r.status).slice(0,120)}); throw new Error(d.loi||("HTTP "+r.status)); }
    const at=d.an_toan||{}; aiLog({ham:"doc-giao-dich",che_do:anh?"anh":"tin_nhan",model:d.model,ms:d.ms,ket_qua:(at.diem||0)>=2?"nghi_ngo":"ok",so_gd:(d.giao_dich||[]).length,
      tin_cay_tb:(d.giao_dich||[]).length?(d.giao_dich.reduce((a,g)=>a+(+g.do_tin_cay||0),0)/d.giao_dich.length):null,diem_injection:at.diem||0,dau_hieu:at.dau_hieu||[]});
    // Đối chiếu với bộ quy tắc: số tiền AI đọc khác số quy tắc thấy rõ ràng thì hạ độ tin cậy để người bán duyệt.
    const soQT=new Set(anh?[]:docQuyTac(chuanHoaNoi(text),md).map(g=>Math.abs(g.so_tien)));
    const ds=(d.giao_dich||[]).map(g=>{ let tc=+g.do_tin_cay||0; let lech=false;
      if(g.can_hoi_lai) tc=Math.min(tc,.6);
      if(soQT.size&&!soQT.has(Math.abs(g.so_tien))){ tc=Math.min(tc,.6); lech=true; }
      const nr=g.nhan?loaiRieng().find(x=>bodau(x.ten)===bodau(g.nhan)):null;
      return {ngay:g.ngay,so_tien:g.so_tien,loai:nr?nr.nhom:g.loai,nhan:nr?nr.id:undefined,kenh:g.kenh&&g.kenh!=="khac"?g.kenh:doanKenh(g.mo_ta||text),nguon:anh?"anh":g.tien_mat?"tien_mat":"tin_nhan",mo_ta:String((anh?"Ảnh: ":"")+(g.mo_ta||text)).slice(0,200),tc:anh?Math.min(tc,.75):tc,phi:0,thue:0,
        doc:"ai",model:d.model,ai:{loai:g.loai,tc:+g.do_tin_cay||0,model:d.model,ly_do:String(g.ly_do||"").slice(0,200)},ly_do:String(g.ly_do||"").replace(/\b(ban_hang|nhap_hang|ca_nhan|khac)\b/g,m=>(LOAI[m]||"chưa rõ").toLowerCase())+(lech?" (số tiền khác với bộ quy tắc, cần bạn xem lại)":"")}; });
    return {ds,model:d.model,ms:d.ms,chung_tu:d.chung_tu,mo_ta_anh:d.mo_ta_anh,an_toan:at};
  } finally { clearTimeout(hen); }
}
// ===== AI phân biệt TIỀN CÁ NHÂN và DOANH THU (lớp 2) =====
// Lớp 1 là bộ quy tắc từ khóa (phanLoai) chạy ngay trong trình duyệt. Lớp 2 gửi các khoản tiền VÀO tài khoản ngân hàng
// cho Gemini (chế độ "phan_loai" của hàm doc-giao-dich) để đọc nội dung chuyển khoản, tên người chuyển, người quen.
// Hai lớp giống nhau thì tăng độ tin cậy; khác nhau thì luôn đưa vào Chờ duyệt kèm lý do của cả hai. AI lỗi thì giữ lớp 1.
async function phanLoaiAI(ds){
  if(!AI_URL||!CFG_SB.supabaseAnonKey||!ds.length) throw new Error("chưa cấu hình máy chủ AI");
  const ve=await veAI(), ctl=new AbortController(), hen=setTimeout(()=>ctl.abort(),30000);
  try{
    const quen=Object.entries(S.quen||{}).slice(0,30).map(([ten,loai])=>({ten,loai}));
    const r=await fetch(AI_URL,{method:"POST",signal:ctl.signal,headers:{"Content-Type":"application/json","Authorization":"Bearer "+ve,"apikey":CFG_SB.supabaseAnonKey},
      body:JSON.stringify({che_do:"phan_loai",hom_nay:iso(HOM_NAY),nguoi_quen:quen,giao_dich:ds})});
    const d=await r.json().catch(()=>({}));
    if(!r.ok||!d.ok||!Array.isArray(d.ket_qua)){ aiLog({ham:"doc-giao-dich",che_do:"phan_loai",ket_qua:d.het_luot?"het_luot":"loi",so_gd:ds.length,loi:String(d.loi||r.status).slice(0,120)}); throw new Error(d.loi||("HTTP "+r.status)); }
    const at=d.an_toan||{};
    aiLog({ham:"doc-giao-dich",che_do:"phan_loai",model:d.model,ms:d.ms,ket_qua:(at.diem||0)>=2?"nghi_ngo":"ok",so_gd:d.ket_qua.length,
      tin_cay_tb:d.ket_qua.length?d.ket_qua.reduce((a,x)=>a+(+x.do_tin_cay||0),0)/d.ket_qua.length:null,diem_injection:at.diem||0});
    return {kq:d.ket_qua,model:d.model};
  } finally { clearTimeout(hen); }
}
let AI_SOAT=false;
async function aiSoatTienVao(txs,imLang){
  const ds=(txs||[]).filter(g=>g&&g.nguon==="sao_ke"&&g.so_tien>0&&!g.ds&&!g.quen&&!g.aiXong&&["da_ghi","cho_duyet"].includes(g.tt)&&g.loai!=="nhap_hang"&&!LA_HOAN(g.mo_ta)).slice(0,40);
  if(!ds.length||AI_SOAT) return null; AI_SOAT=true;
  try{
    const ttCu=new Map(ds.map(g=>[g.id,g.tt]));
    const {kq,model}=await phanLoaiAI(ds.map(g=>({id:String(g.id),chieu:"vao",so_tien:g.so_tien,noi_dung:String(g.goc||hienND(g)||g.mo_ta).slice(0,250),nguoi:tenNguoi(g.mo_ta)||""})));
    const dem={ban_hang:0,ca_nhan:0,khac:0,doi:0,lech:0};
    for(const r of kq){ const g=S.tx.find(t=>String(t.id)===String(r.id)); if(!g||g.tt!==ttCu.get(g.id)) continue; // người bán đã tự xử lý: không ghi đè
      const qt={loai:g.loai,tc:g.tc}, ai={loai:r.loai,tc:Math.max(0,Math.min(1,+r.do_tin_cay||0)),ly_do:String(r.ly_do||"").slice(0,200),dau_hieu:(r.dau_hieu||[]).slice(0,3),model,nghi:!!r.nghi_tan_cong};
      g.qt=qt; g.ai=ai; g.doc="ai"; g.aiXong=1; g.model=model;
      if(ai.loai===qt.loai&&ai.loai!=="khac"){ g.tc=Math.max(qt.tc,ai.tc); g.ly_do=ai.ly_do+" (khớp với bộ quy tắc)"; }
      else if(qt.loai==="khac"){ g.loai=ai.loai; g.tc=Math.min(ai.tc,.9); g.ly_do=ai.ly_do; }
      else if(ai.loai==="khac"){ g.tc=Math.min(qt.tc,.6); g.ly_do="AI chưa đủ dấu hiệu để xác nhận: "+ai.ly_do; }
      else { dem.lech++; g.lech=1; g.loai=ai.tc>qt.tc?ai.loai:qt.loai; g.tc=Math.min(.55,Math.max(ai.tc,qt.tc)); g.ly_do=`Bộ quy tắc đoán ${LOAI[qt.loai].toLowerCase()}, AI đoán ${LOAI[ai.loai].toLowerCase()}: ${ai.ly_do} Bạn chọn giúp nhé.`; }
      if(ai.nghi) g.tc=Math.min(g.tc,.4);
      const tt=g.loai!=="khac"&&g.tc>=NGUONG_TU_GHI&&!luonHoi()?"da_ghi":"cho_duyet"; if(tt!==g.tt) dem.doi++; g.tt=tt;
      dem[g.tt==="cho_duyet"?"khac":g.loai==="ca_nhan"?"ca_nhan":"ban_hang"]++; }
    log("AI phân loại tiền vào",{so_gd:kq.length,doanh_thu:dem.ban_hang,ca_nhan:dem.ca_nhan,cho_duyet:dem.khac,lech:dem.lech});
    if(APP==="user"&&AUTH.luuNgaySo) AUTH.luuNgaySo(S).catch(()=>{}); else luu(); if(!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||"")) render();
    if(!imLang) toast(`AI Gemini đã soát ${kq.length} khoản tiền vào: ${dem.ban_hang} doanh thu đã ghi · ${dem.ca_nhan} tiền cá nhân · ${dem.khac} chờ bạn duyệt${dem.lech?` (${dem.lech} khoản AI và quy tắc đoán khác nhau)`:""}`,5200);
    return dem;
  }catch(e){ console.warn("AI phân loại tiền vào lỗi, giữ kết quả bộ quy tắc:",e); return null; }
  finally{ AI_SOAT=false; }
}
// ===== Đối soát trùng (core/dedup.py) =====
function timTrung(g){
  if(g.nguon==="tien_mat") return null;
  const moiSet=new Set([g.so_tien,g.so_tien-g.phi-g.thue]); const nm=pIso(g.ngay);
  for(const d of S.tx){
    if(!["da_ghi","cho_duyet"].includes(d.tt)) continue;
    if(d.nguon===g.nguon||d.nguon==="tien_mat") continue;
    if(![d.so_tien,d.so_tien-d.phi-d.thue].some(v=>moiSet.has(v))) continue;
    if(Math.abs((pIso(d.ngay)-nm)/864e5)<=SO_NGAY_KHOP) return d.id;
  }
  return null;
}
function ghiNhan(ds){
  const bay=new Date(), gioNay=String(bay.getHours()).padStart(2,"0")+":"+String(bay.getMinutes()).padStart(2,"0");
  for(const g of ds){ if(!g.gio&&g.ngay===iso(bay)) g.gio=gioNay; const tr=timTrung(g);
    if(tr!=null){ g.tt="trung"; g.trung=tr; } else if(g.loai!=="khac"&&g.tc>=NGUONG_TU_GHI&&!luonHoi()) g.tt="da_ghi"; else g.tt="cho_duyet";
    g.id=S.nextId++; S.tx.push(g); }
  return ds;
}
function napMau(){
  for(const r of LICH_SU) S.tx.push({id:S.nextId++,ngay:r[0],so_tien:r[1],loai:r[2],nguon:r[3],mo_ta:r[4],phi:r[5],thue:r[6],tc:1,tt:"da_ghi"});
  ghiNhan(docQuyTac(SAMPLE_MSG.join("\n"),HOM_NAY));
  ghiNhan(SAMPLE_SAN.map(r=>({ngay:r[0],so_tien:r[2],loai:"ban_hang",nguon:"san",mo_ta:"Đơn sàn "+r[1],tc:.95,phi:r[3],thue:r[4]})));
  ghiNhan(SAMPLE_SK.map(r=>{const [l,tc]=phanLoai(r[2]);return {ngay:r[0],so_tien:r[1],loai:l,nguon:"sao_ke",mo_ta:r[2],tc,phi:0,thue:0};}));
  if(!S.cfg.ten) S.cfg.ten="Shop thời trang Lan";
  log("Nạp dữ liệu mẫu"); luu();
}
// ===== Cảnh báo ngưỡng (core/threshold.py) =====
// Tiền vào tài khoản ngân hàng trong năm: tách doanh thu (vào sổ) với tiền cá nhân (không vào sổ) và khoản chưa rõ.
function tienVaoCard(nam){
  const vao=S.tx.filter(t=>t.nguon==="sao_ke"&&t.so_tien>0&&!t.ds&&t.tt!=="bo_qua"&&t.ngay.startsWith(nam)); if(!vao.length) return "";
  const nhom=[["dt","Doanh thu (vào sổ S1a)",t=>t.tt==="da_ghi"&&t.loai==="ban_hang","#62C3A7"],["cn","Tiền cá nhân (lọc ra)",t=>t.loai==="ca_nhan","#9AA3B8"],["cr","Chưa rõ, chờ bạn duyệt",t=>!(t.tt==="da_ghi"&&t.loai==="ban_hang")&&t.loai!=="ca_nhan","#F2BE45"]]
    .map(([k,ten,f,mau])=>{ const ds=vao.filter(f); return {k,ten,mau,n:ds.length,st:ds.reduce((a,t)=>a+t.so_tien,0)}; });
  const tong=nhom.reduce((a,x)=>a+x.st,0)||1, nAI=vao.filter(t=>t.ai).length, lech=vao.filter(t=>t.ai&&t.qt&&t.ai.loai!==t.qt.loai&&t.qt.loai!=="khac"&&t.ai.loai!=="khac").length;
  const chuaSoat=vao.filter(t=>!t.ai&&!t.quen&&["da_ghi","cho_duyet"].includes(t.tt)).length;
  return `<div class="card tienvao"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><h3 style="margin:0">${ic("bank",24)}Tiền vào tài khoản: doanh thu hay tiền cá nhân?</h3>
   <p class="sub" style="font-size:.85rem;margin:.3em 0 0">Hộ kinh doanh thường dùng chung một tài khoản. Chỉ phần <b>doanh thu</b> được ghi vào sổ và cộng vào ngưỡng; tiền người thân gửi, vay, trả nợ… được lọc ra.</p></div>
   ${chuaSoat?`<button class="btn sm" data-act="aisoat">${ic("spark",18)}Cho AI soát ${chuaSoat} khoản</button>`:""}</div>
   <div class="tvbar">${nhom.map(x=>x.st?`<i style="width:${x.st/tong*100}%;background:${x.mau}" title="${x.ten}: ${tien(x.st)}"></i>`:"").join("")}</div>
   <div class="tvds">${nhom.map(x=>`<div><span class="dot" style="background:${x.mau}"></span><span>${x.ten}</span><b>${tien(x.st)}</b><small>${x.n} khoản</small></div>`).join("")}</div>
   <p class="sub" style="font-size:.8rem;margin:.4em 0 0">${ic("spark",14)} ${nAI} khoản đã được AI Gemini soát lần 2 (lớp 2) sau bộ quy tắc từ khóa (lớp 1)${lech?`; ${lech} khoản hai lớp đoán khác nhau đã đưa vào Chờ duyệt`:""}. <a href="#cho-duyet">Mở Chờ duyệt</a></p></div>`;
}
function tongQuan(heso=1){
  const nam=String(HOM_NAY.getFullYear()), nguong=S.cfg.nguong;
  const tn=S.tx.filter(t=>t.tt==="da_ghi"&&t.ngay.startsWith(nam));
  const ban=tn.filter(t=>t.loai==="ban_hang"), nhap=tn.filter(t=>t.loai==="nhap_hang");
  const sum=(a,f)=>a.reduce((s,t)=>s+f(t),0);
  const lk=sum(ban,t=>t.so_tien), phi=sum(ban,t=>t.phi), cp=sum(nhap,t=>t.so_tien);
  const kq={lk,nguong,tl:nguong?lk/nguong:0,phi,thue:sum(ban,t=>t.thue),cp,lai:lk-phi-cp,tb:0,dk:lk,cham:null,muc:"an_toan"};
  if(!ban.length) return kq;
  const bd=pIso(ban.map(t=>t.ngay).sort()[0]);
  const songay=Math.max(Math.round((HOM_NAY-bd)/864e5)+1,1);
  const tb=lk/songay*heso, cuoi=new Date(HOM_NAY.getFullYear(),11,31);
  kq.tb=tb; kq.dk=Math.round(lk+tb*Math.round((cuoi-HOM_NAY)/864e5));
  const con=nguong-lk;
  if(con<=0) kq.cham=HOM_NAY; else if(tb>0){ const d=new Date(HOM_NAY); d.setDate(d.getDate()+Math.ceil(con/tb)); if(d<=cuoi) kq.cham=d; }
  kq.moc=mocCB().filter(m=>kq.tl>=m).length;
  if(con<=0) kq.muc="da_vuot"; else if(kq.moc>0||kq.cham) kq.muc="sap_cham";
  return kq;
}
function theoThang(ds){
  const m={};
  for(const t of ds){ if(t.tt!=="da_ghi"||!["ban_hang","nhap_hang"].includes(t.loai)) continue;
    const k=t.ngay.slice(0,7); m[k]=m[k]||{dt:0,san:0,phi:0,thue:0,cp:0};
    if(t.loai==="ban_hang"){ m[k].dt+=t.so_tien; if(t.nguon==="san") m[k].san+=t.so_tien; m[k].phi+=t.phi; m[k].thue+=t.thue; } else m[k].cp+=t.so_tien; }
  return Object.keys(m).sort().map(k=>({k,...m[k],lai:m[k].dt-m[k].phi-m[k].cp}));
}

// ===== Biểu đồ SVG =====
function barChart(rows){
  const W=640,H=250,L=46,B=26,T=10, n=rows.length; if(!n) return "";
  const vals=rows.flatMap(r=>[r.dt,r.cp,r.lai]); const mx=Math.max(...vals,1), mn=Math.min(0,...vals);
  const step=Math.pow(10,Math.floor(Math.log10(mx)))*(mx/Math.pow(10,Math.floor(Math.log10(mx)))>5?2:1);
  const top=Math.ceil(mx/step)*step, bot=Math.floor(mn/step)*step;
  const y=v=>T+(top-v)/(top-bot)*(H-T-B), gw=(W-L-6)/n, bw=Math.min(14,gw/4);
  let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Doanh thu, chi phí, lãi gộp theo tháng">`;
  for(let v=bot;v<=top+1;v+=step){ s+=`<line x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" ${v===0?'stroke-width="1.5"':''}/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${Math.round(v/1e6)} tr</text>`; }
  rows.forEach((r,i)=>{ const x0=L+i*gw+gw/2-bw*1.5;
    [[r.dt,"var(--c1)"],[r.cp,"var(--c2)"],[r.lai,"var(--c3)"]].forEach(([v,c],j)=>{ const a=y(Math.max(v,0)),b=y(Math.min(v,0));
      s+=`<rect class="grow" style="--d:${i}" x="${x0+j*bw}" y="${a}" width="${bw-2}" height="${Math.max(b-a,1)}" rx="${Math.min(5,(bw-2)/2)}" fill="${c}"><title>${r.k}: ${tien(v)}</title></rect>`; });
    s+=`<text x="${L+i*gw+gw/2}" y="${H-8}" text-anchor="middle">T${+r.k.slice(5)}</text>`; });
  return s+"</svg>";
}
function lineChart(tq){
  const nam=HOM_NAY.getFullYear(), ban=S.tx.filter(t=>t.tt==="da_ghi"&&t.loai==="ban_hang"&&t.ngay.startsWith(String(nam)));
  if(!ban.length) return "";
  const W=900,H=240,L=54,B=24,T=16, d0=new Date(nam,0,1), d1=new Date(nam,11,31), span=(d1-d0);
  const top=Math.max(S.cfg.nguong,tq.dk)*1.08, x=d=>L+(d-d0)/span*(W-L-10), y=v=>T+(1-v/top)*(H-T-B);
  const byDay={}; ban.forEach(t=>byDay[t.ngay]=(byDay[t.ngay]||0)+t.so_tien);
  let c=0, pts=[[x(d0),y(0)]]; Object.keys(byDay).sort().forEach(k=>{c+=byDay[k]; pts.push([x(pIso(k)),y(c)]);});
  let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Doanh thu lũy kế và dự báo">`;
  const st=top>2e9?5e8:2e8; for(let v=0;v<=top;v+=st) s+=`<line x1="${L}" x2="${W}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end">${gon(v)}</text>`;
  for(let m=0;m<12;m++) s+=`<text x="${x(new Date(nam,m,15))}" y="${H-6}" text-anchor="middle">T${m+1}</text>`;
  s+=`<path class="areafill" d="M${pts.map(p=>p.join(",")).join("L")}L${pts.at(-1)[0]},${y(0)}Z" fill="url(#ga)"/>`;
  s+=`<polyline class="drawline" pathLength="1" points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="var(--c1)" stroke-width="3" stroke-linejoin="round"/>`;
  s+=`<line x1="${x(HOM_NAY)}" y1="${y(tq.lk)}" x2="${x(d1)}" y2="${y(tq.dk)}" stroke="var(--c2)" stroke-width="2.5" stroke-dasharray="6 5"/>`;
  s+=`<circle cx="${x(HOM_NAY)}" cy="${y(tq.lk)}" r="9" fill="var(--c1)" opacity=".2"><animate attributeName="r" values="6;12;6" dur="2.4s" repeatCount="indefinite"/></circle><circle cx="${x(HOM_NAY)}" cy="${y(tq.lk)}" r="5" fill="var(--c1)" stroke="#fff" stroke-width="2"/>`;
  s+=`<line x1="${L}" x2="${W}" y1="${y(S.cfg.nguong)}" y2="${y(S.cfg.nguong)}" stroke="var(--bad)" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  s+=`<text x="${L+6}" y="${y(S.cfg.nguong)-6}" style="fill:var(--bad);font-weight:700">Ngưỡng ${gon(S.cfg.nguong)}</text>`;
  return s+"</svg>";
}

// ===== Kết nối ngân hàng & sàn =====
const NH=[ // ngân hàng: mã, tên, màu, cách tự động khả dụng (theo tài liệu SePay/Casso, cần kiểm tra lại khi triển khai)
 ["vcb","Vietcombank","#2E8B57"],["tcb","Techcombank","#E2483D"],["mb","MB Bank","#3557C8"],["bidv","BIDV","#1F6F8B"],
 ["ctg","VietinBank","#2F5FA7"],["acb","ACB","#2B67C9"],["tpb","TPBank","#7A3FB8"],["vpb","VPBank","#1D9B6C"]];
const SAN=[["shopee","Shopee","#EE6A3C",.12],["tiktok","TikTok Shop","#1B1B2F",.1],["lazada","Lazada","#3B3FC4",.11]];
const CACH_NH={api:"Tự động qua dịch vụ đọc biến động số dư (kiểu Casso, SePay)",file:"Tải file sao kê (CSV)",sms:"Dán tin nhắn biến động số dư"};
const CACH_SAN={api:"Kết nối Open Platform của sàn (cần sàn duyệt ứng dụng)",file:"Tải báo cáo đơn hàng / thu nhập (CSV)"};
let THUE_SAN=.015; // hàng hóa: 1% GTGT + 0,5% TNCN khấu trừ tại nguồn (NĐ 117/2025/NĐ-CP, theo tổng hợp thứ cấp, cần đối chiếu)
const bodau=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();
/* Lọc nội dung chuyển khoản: bỏ mã giao dịch, giờ, số tài khoản, tiền tố ngân hàng; giữ phần người chuyển ghi */
function lamSachND(v){ let t=String(v||"");
  t=t.replace(/^MBVCB\.\d+\.\d+\./i,"").replace(/^(IBFT|IBT|CK|CKN|TT|QR|NAPAS|VCB|MOMO)[\s.:\-]+/i,"");
  t=t.replace(/[.\s\-]*(CT\s+(tu|den|DEN)|chuyen tu tk|tu TK|toi TK|NHAN TU|tai Napas|qua Napas|TKThe|Trace|Ref)\b.*$/i,"");
  t=t.replace(/\b(Ma\s*GD|MGD|So\s*GD|GD|FT|ID)\s*[:#]?\s*[A-Z0-9]*\d[A-Z0-9]*\b/gi," ");
  t=t.replace(/\b\d{6,8}[-\s]?\d{1,2}:\d{2}(:\d{2})?\b/g," ").replace(/\b\d{1,2}:\d{2}(:\d{2})?\b/g," ").replace(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}\b/g," ");
  t=t.replace(/\b(?=[A-Z0-9]*\d)(?=[A-Z0-9]*[A-Z])[A-Z0-9]{8,}\b/g," ").replace(/\b\d{7,}\b/g," ").replace(/\bQR\b/g," ");
  t=t.replace(/\s{2,}/g," ").replace(/^[\s.,:;\-]+|[\s.,:;\-]+$/g,"");
  return t; }
function hienND(t){ const m=String(t.mo_ta||""); if(t.nguon!=="sao_ke") return m; const nd=lamSachND(m.split(" · ").pop()); return nd||"(không có nội dung)"; }
function gioTx(t){ if(t.gio) return t.gio; const s=String(t.goc||t.mo_ta||""), m=s.match(/\b\d{6,8}[-\s]?(\d{1,2}:\d{2})(?::\d{2})?\b/)||s.match(/\b(\d{1,2}:\d{2}):\d{2}\b/); return m?m[1].padStart(5,"0"):""; }
/* Từ khóa bổ sung (ngoài danh sách quản trị viên đặt) để nhận ra tiền bán hàng / tiền cá nhân trong nội dung không dấu */
const SP_TU="banh|hoa|ao|quan|dam|giay|dep|tui|vi|non|mu|my pham|son|kem|nuoc hoa|tra sua|cafe|ca phe|com|bun|pho|xoi|che|trai cay|rau|thit|hai san|do an|do uong|banh mi|banh kem|hang|don|sp|san pham|sach|do choi|phu kien|dien thoai|op lung|nail|spa|combo|ship";
const KW_BAN=new RegExp("(^|[^a-z0-9])((tra|gui|chuyen|ck|thanh toan|tt)\\s+tien\\s+(?!nha|dien|nuoc|hoc|an |tro|no|vay|muon|me|bo(?!\\s+("+SP_TU+")([^a-z0-9]|$)))\\w+|tien\\s+(bo\\s+)?("+SP_TU+")|(ban|mua|dat|coc|order|thanh toan|tt)\\s+("+SP_TU+")|dat coc|tien coc|ma don|don\\s*\\d+|dh\\s*\\d+|cod)([^a-z0-9]|$)");
const KW_CN=new RegExp("(^|[^a-z0-9])((me|ma|bo|ba|ong|noi|ngoai|co|chu|di|cau|vo|chong|con)\\s+(gui|chuyen|cho|ck)|gui me|gui bo|tien nha|tien tro|hoc phi|sinh hoat|tien an|luong|thuong tet|li xi|mung cuoi|dam cuoi|dam hieu|tra no|cho muon|muon tien|vay tien)([^a-z0-9]|$)");
const knSrc=k=>k==="sepay"?["sepay","SePay","#2667FF","nh"]:[...NH.map(x=>[...x,"nh"]),...SAN.map(x=>[x[0],x[1],x[2],"san"])].find(x=>x[0]===k);
const MONO={sepay:"SE",vcb:"VCB",tcb:"TCB",mb:"MB",bidv:"BIDV",ctg:"VTB",acb:"ACB",tpb:"TPB",vpb:"VPB",shopee:"SP",tiktok:"TT",lazada:"LZ"};
const NH_LOGO=["vcb","tcb","mb","bidv","ctg","acb","tpb","vpb","shopee","tiktok","lazada"];
function mono(k,sz=40){ if(NH_LOGO.includes(k)) return `<span class="mono mono-logo" style="width:${sz}px;height:${sz}px" aria-hidden="true"><img src="assets/nh/${k}.png" alt="" draggable="false"></span>`;
  const s=knSrc(k); return `<span class="mono" style="--mc:${s[2]};width:${sz}px;height:${sz}px;font-size:${Math.round(sz*(MONO[k].length>3?.24:.3))}px" aria-hidden="true">${MONO[k]}</span>`; }
let KN_SEED=7; const rnd=()=>{ KN_SEED=(KN_SEED*16807)%2147483647; return KN_SEED/2147483647; };
const TEN=["NGUYEN THI HOA","TRAN MINH TUAN","LE THU TRANG","PHAM VAN NAM","VO NGOC ANH","DANG THI MAI","BUI QUANG HUY"];
function nowStr(){ const d=new Date(), z=n=>String(n).padStart(2,"0"); return `${z(d.getHours())}:${z(d.getMinutes())} ${z(d.getDate())}/${z(d.getMonth()+1)}`; }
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
    if(rnd()<.45){ const x=Math.round(150+rnd()*300)*1000; ds.push({ngay:d,so_tien:-x,nguon:"sao_ke",mo_ta:`${s[1]} · Chi: hoan tien khach tra hang ${TEN[Math.floor(rnd()*TEN.length)]}`,phi:0,thue:0,loai:"ban_hang",tc:.9}); }
  } else {
    const n=3+Math.floor(rnd()*3);
    for(let i=0;i<n;i++){ const x=Math.round((120+rnd()*700))*1000, ma=s[1].slice(0,2).toUpperCase()+(2600+Math.floor(rnd()*900));
      if(i===0&&rnd()<.5){ ds.push({ngay:d,so_tien:-x,nguon:"san",san:k,mo_ta:`${s[1]} · Đơn ${ma} khách trả hàng, hoàn tiền`,phi:0,thue:0,loai:"ban_hang",tc:.95,ma:k+":R"+ma}); continue; }
      ds.push({ngay:d,so_tien:x,nguon:"san",san:k,mo_ta:`${s[1]} · Đơn ${ma} hoàn thành`,phi:Math.round(x*SAN.find(z=>z[0]===k)[3]),thue:Math.round(x*THUE_SAN),loai:"ban_hang",tc:.95}); }
  }
  ds=ds.map(g=>{ if(g.loai) return g; if(LA_HOAN(g.mo_ta)) return {...g,loai:"ban_hang",so_tien:-Math.abs(g.so_tien),tc:.9}; const [l,tc]=phanLoai(g.mo_ta); let t=tc;
    if(kn.mucdich==="lan"&&l!=="nhap_hang") t=Math.min(t,.6); return {...g,loai:/\bChi:/.test(g.mo_ta)?"nhap_hang":l,tc:/\bChi:/.test(g.mo_ta)?.9:t}; });
  const tx=ghiNhanKN(ds);
  kn.last=nowStr(); kn.lastTs=Date.now(); kn.n=(kn.n||0)+tx.length;
  const kq={da_ghi:0,cho_duyet:0,trung:0,bo_qua:0}; tx.forEach(g=>kq[g.tt]++);
  S.dongbo.unshift({t:kn.last,k,n:tx.length,...kq}); S.dongbo=S.dongbo.slice(0,60);
  log("Đồng bộ",{nguon:s[1],so_gd:tx.length}); return kq;
}
function tenNguoi(mo){ const t=String(mo).split(" · ").pop().replace(/^(MOMO|CK|IBFT|FT\w*)\s+/,"");
  const m=t.match(/^([A-Z][A-Z]+(?: [A-Z]+){1,3})(?= [a-z0-9]|$)/); return m&&!/SHOPEE|TIKTOK|LAZADA/.test(m[1])?m[1]:null; }
function nhoNguoi(t,loai){ if(!["sao_ke"].includes(t.nguon)||t.so_tien<0) return ""; const n=tenNguoi(t.mo_ta); if(!n||loai==="khac") return "";
  S.quen=S.quen||{}; if(S.quen[n]===loai) return ""; S.quen[n]=loai; log("Nhớ người chuyển",{ten:n,loai}); return ` Lần sau tiền từ ${n} sẽ tự ghi là ${LOAI[loai]}.`; }
function ghiNhanKN(ds){ const out=[];
  for(const g of ds){ if(g.ds){ g.tt="bo_qua"; g.loai="khac"; g.tc=1; g.id=S.nextId++; S.tx.push(g); out.push(g); continue; }
    if(g.ma && S.tx.some(t=>t.ma===g.ma)) continue;
    const n=g.nguon==="sao_ke"&&g.so_tien>0&&tenNguoi(g.mo_ta); if(n&&S.quen&&S.quen[n]){ g.loai=S.quen[n]; g.tc=.9; g.quen=n; }
    out.push(...ghiNhan([g])); }
  if(APP==="user"&&out.length) setTimeout(()=>aiSoatTienVao(out),0); // lớp 2: AI soát tiền vào, chạy nền
  return out; }
// ---- đọc file CSV sao kê / báo cáo sàn ----
function tachCSV(txt){ const sep=(txt.split("\n")[0].match(/;/g)||[]).length>(txt.split("\n")[0].match(/,/g)||[]).length?";":",";
  const rows=[]; let row=[],f="",q=false;
  for(let i=0;i<txt.length;i++){ const c=txt[i];
    if(q){ if(c==='"'){ if(txt[i+1]==='"'){f+='"';i++;} else q=false; } else f+=c; }
    else if(c==='"') q=true; else if(c===sep){ row.push(f); f=""; } else if(c==="\n"||c==="\r"){ if(c==="\r"&&txt[i+1]==="\n") i++; row.push(f); f=""; if(row.some(x=>x.trim())) rows.push(row); row=[]; } else f+=c; }
  row.push(f); if(row.some(x=>x.trim())) rows.push(row); return rows; }
const COT={ngay:["ngay giao dich","ngay","date","thoi gian","transaction date","ngay hoan thanh"],
  co:["so tien ghi co","ghi co","credit","tien vao","co"],no:["so tien ghi no","ghi no","debit","tien ra","no"],ma:["ma don","ma giao dich","so tham chieu","order id","reference","ma gd"],
  thue:["thue khau tru","thue","tax"],phi:["phi san","phi dich vu","phi","fee"],mota:["noi dung","mo ta","dien giai","description","chi tiet","ten san pham"],tien:["so tien","thanh tien","amount","tong tien","gia tri"]};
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
    if(s[3]==="san"){ g.san=k; g.loai="ban_hang"; g.tc=.95; if(chi||LA_HOAN(mo)){ g.so_tien=-x; g.phi=-Math.abs(g.phi); g.thue=-Math.abs(g.thue); } else if(!g.thue) g.thue=Math.round(x*THUE_SAN); }
    else if(LA_HOAN(mo)){ g.loai="ban_hang"; g.so_tien=-x; g.tc=.9; }
    else { const sanK=SAN.find(z=>bodau(mo).includes(bodau(z[1]).split(" ")[0])); if(sanK&&!chi){ g.ds=sanK[0]; }
      else { const [l,tc]=phanLoai(mo); g.loai=chi?(l==="khac"?"nhap_hang":l):l; g.tc=chi?(l==="nhap_hang"?tc:Math.min(tc,.75)):(S.kn[k]?.mucdich==="lan"&&l!=="nhap_hang"?Math.min(tc,.6):tc); } }
    ds.push(g); }
  if(!ds.length) return {loi:"Không đọc được dòng nào có số tiền."};
  const tx=ghiNhanKN(ds), kq={da_ghi:0,cho_duyet:0,trung:0,bo_qua:0}; tx.forEach(g=>kq[g.tt]++);
  const kn=S.kn[k]; kn.on=true; kn.last=nowStr(); kn.lastTs=Date.now(); kn.n=(kn.n||0)+tx.length; if(!kn.cach) kn.cach="file";
  S.dongbo.unshift({t:kn.last,k,n:tx.length,...kq,file:1,bo:ds.length-tx.length}); log("Nạp file",{nguon:s[1],so_gd:tx.length,bo_trung_ma:ds.length-tx.length});
  return {kq,n:tx.length,bo:ds.length-tx.length,cot:Object.keys(m)}; }
const DL_WEB={save:async({filename,data})=>{ const u=URL.createObjectURL(data), el=document.createElement("a"); el.href=u; el.download=filename; document.body.appendChild(el); el.click(); setTimeout(()=>{ el.remove(); URL.revokeObjectURL(u); },4000); }};
let DL=null; if(!(window.claude&&claude.use)){ DL=DL_WEB; document.body.classList.add("cotai"); }
try{ (window.claude&&claude.use?claude.use("downloads"):Promise.resolve(DL)).then(d=>{ DL=d; if(d) document.body.classList.add("cotai"); }).catch(()=>{}); }catch(e){}
async function taiFile(ten,noidung,mime){ if(!DL){ toast("Trình xem này không cho tải file. Mở bản demo trên claude.ai để tải."); return; }
  try{ await DL.save({filename:ten,data:new Blob([noidung],{type:mime})}); toast("Đã lưu "+ten); }catch(e){ toast(e&&e.code==="declined"?"Bạn đã hủy lưu file":"Không lưu được file ("+(e&&e.code||"lỗi")+")"); } }
const csvO=v=>{ v=String(v??""); return /[",;\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v; };
// ---- xuất Excel (.xlsx) có định dạng: tự đóng gói zip, không cần thư viện ----
const XL={
  crcT:(()=>{ const t=new Uint32Array(256); for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c=c&1?0xEDB88320^(c>>>1):c>>>1; t[n]=c>>>0; } return t; })(),
  crc(b){ let c=0xFFFFFFFF; for(let i=0;i<b.length;i++) c=XL.crcT[(c^b[i])&255]^(c>>>8); return (c^0xFFFFFFFF)>>>0; },
  zip(files){ const enc=new TextEncoder(), parts=[], cd=[]; let off=0;
    const u16=v=>[v&255,(v>>>8)&255], u32=v=>[v&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255];
    for(const [ten,txt] of files){ const n=enc.encode(ten), d=enc.encode(txt), c=XL.crc(d);
      const h=[...u32(0x04034b50),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(d.length),...u32(d.length),...u16(n.length),...u16(0)];
      parts.push(new Uint8Array(h),n,d);
      cd.push(new Uint8Array([...u32(0x02014b50),...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(d.length),...u32(d.length),...u16(n.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(off)]),n);
      off+=h.length+n.length+d.length; }
    const cdl=cd.reduce((a,x)=>a+x.length,0);
    const end=new Uint8Array([...u32(0x06054b50),...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(cdl),...u32(off),...u16(0)]);
    const all=[...parts,...cd,end], out=new Uint8Array(all.reduce((a,x)=>a+x.length,0)); let p=0; all.forEach(x=>{ out.set(x,p); p+=x.length; }); return out; },
  x:v=>String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,""),
  col:i=>{ let s=""; i++; while(i>0){ const m=(i-1)%26; s=String.fromCharCode(65+m)+s; i=Math.floor((i-1)/26); } return s; },
  ngay:iso=>{ const [y,m,d]=iso.split("-").map(Number); return (Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5; },
  // kiểu ô (thứ tự khớp cellXfs bên dưới)
  S:{td:1,tieude:2,giua_nghieng:3,dau:4,chu:5,ngay:6,so:7,tong_chu:8,tong_so:9,phai_dam:10,phai_nghieng:11,ky_ten:12,ky_ghi:13,chu_thich:14,thuong:15,chu_giua:16,tong_trong:17,ma_cot:18,phai_thuong:19},
  styles(){ const B='<border><left style="thin"><color rgb="FF5B6B82"/></left><right style="thin"><color rgb="FF5B6B82"/></right><top style="thin"><color rgb="FF5B6B82"/></top><bottom style="thin"><color rgb="FF5B6B82"/></bottom><diagonal/></border>';
    const f=(sz,b,i,c)=>`<font>${b?"<b/>":""}${i?"<i/>":""}<sz val="${sz}"/><color rgb="${c||"FF111827"}"/><name val="Times New Roman"/><family val="1"/><charset val="163"/></font>`;
    const al=(h,v,w,ind)=>`<alignment horizontal="${h}" vertical="${v||"center"}"${w?' wrapText="1"':""}${ind?` indent="${ind}"`:""}/>`;
    const xf=(font,fill,bd,num,a)=>`<xf numFmtId="${num}" fontId="${font}" fillId="${fill}" borderId="${bd}" xfId="0"${num?' applyNumberFormat="1"':""} applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">${a}</xf>`;
    const xfs=[ xf(0,0,0,0,al("general","bottom")),
      xf(1,0,0,0,al("left")), xf(2,0,0,0,al("center")), xf(3,0,0,0,al("center")),
      xf(1,2,1,0,al("center","center",1)), xf(0,0,1,0,al("left","center",1,1)), xf(0,0,1,165,al("center")), xf(0,0,1,164,al("right","center",0,1)),
      xf(1,3,1,0,al("center")), xf(1,3,1,164,al("right","center",0,1)), xf(1,0,0,0,al("right")), xf(3,0,0,0,al("right","center",1)),
      xf(1,0,0,0,al("center")), xf(3,0,0,0,al("center","center",1)), xf(4,0,0,0,al("left","top",1)), xf(0,0,0,0,al("left")),
      xf(0,0,1,0,al("center")), xf(1,3,1,0,al("center")), xf(3,4,1,0,al("center")), xf(3,0,0,0,al("right")) ];
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0;[Red]\\-#,##0;\\-"/><numFmt numFmtId="165" formatCode="dd/mm/yyyy"/></numFmts>
<fonts count="5">${f(12)}${f(12,1)}${f(15,1,0,"FF0B2E6F")}${f(12,0,1)}${f(10,0,1,"FF6B7280")}</fonts>
<fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFDCE8FB"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF1F5FB"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEEF3FA"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>${B}</borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="${xfs.length}">${xfs.join("")}</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`; },
  // bang: {ten, cot:[độ rộng], dong:[{h, o:[{v, s, f, ngay}]}], gop:["A1:C1"], codinh: số dòng cố định, inLap:"8:9"}
  sheet(b){ const rows=b.dong.map((r,ri)=>{ if(!r) return ""; const cs=(r.o||[]).map((o,ci)=>{ if(!o) return ""; const ref=XL.col(ci)+(ri+1), st=o.s?` s="${o.s}"`:"";
        if(o.f) return `<c r="${ref}"${st}><f>${XL.x(o.f)}</f><v>${o.v||0}</v></c>`;
        if(o.ngay) return `<c r="${ref}"${st}><v>${XL.ngay(o.ngay)}</v></c>`;
        if(typeof o.v==="number") return `<c r="${ref}"${st}><v>${o.v}</v></c>`;
        if(o.v==null||o.v==="") return `<c r="${ref}"${st}/>`;
        return `<c r="${ref}"${st} t="inlineStr"><is><t xml:space="preserve">${XL.x(o.v)}</t></is></c>`; }).join("");
      return `<row r="${ri+1}"${r.h?` ht="${r.h}" customHeight="1"`:""}>${cs}</row>`; }).join("");
    const pane=b.codinh?`<pane ySplit="${b.codinh}" topLeftCell="A${b.codinh+1}" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A${b.codinh+1}" sqref="A${b.codinh+1}"/>`:"";
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
<sheetViews><sheetView workbookViewId="0" showGridLines="0" zoomScale="110">${pane}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/>
<cols>${b.cot.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("")}</cols>
<sheetData>${rows}</sheetData>${b.gop.length?`<mergeCells count="${b.gop.length}">${b.gop.map(g=>`<mergeCell ref="${g}"/>`).join("")}</mergeCells>`:""}
<printOptions horizontalCentered="1"/><pageMargins left="0.6" right="0.5" top="0.6" bottom="0.7" header="0.3" footer="0.3"/>
<pageSetup paperSize="9" orientation="${b.ngang?"landscape":"portrait"}" fitToWidth="1" fitToHeight="0"/>
<headerFooter><oddFooter>&amp;L&amp;"Times New Roman,Italic"&amp;9 ${XL.x((b.chan||"").replace(/&/g,"&&"))}&amp;R&amp;"Times New Roman,Italic"&amp;9Trang &amp;P/&amp;N</oddFooter></headerFooter></worksheet>`; },
  file(b){ const ten=b.ten.replace(/[\[\]:*?\/\\]/g," ").slice(0,31);
    return XL.zip([
      ["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`],
      ["_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`],
      ["docProps/core.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${XL.x(b.tieude||ten)}</dc:title><dc:creator>Sổ Sách AI</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${new Date().toISOString().slice(0,19)}Z</dcterms:created></cp:coreProperties>`],
      ["xl/workbook.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${XL.x(ten)}" sheetId="1" r:id="rId1"/></sheets>${b.inLap?`<definedNames><definedName name="_xlnm.Print_Titles" localSheetId="0">'${XL.x(ten.replace(/'/g,"''"))}'!$${b.inLap.replace(":",":$")}</definedName></definedNames>`:""}</workbook>`],
      ["xl/_rels/workbook.xml.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
      ["xl/styles.xml",XL.styles()],
      ["xl/worksheets/sheet1.xml",XL.sheet(b)] ]); }
};
function kyKhoang(ky){ const nam=HOM_NAY.getFullYear(), d2=n=>String(n).padStart(2,"0"); let a=1,b=12;
  if(ky.startsWith("q")){ a=3*(+ky[1])-2; b=a+2; } else if(ky.startsWith("t")){ a=b=+ky.slice(1); }
  const cuoi=new Date(nam,b,0).getDate(); return `Từ ngày 01/${d2(a)}/${nam} đến ngày ${cuoi}/${d2(b)}/${nam}`; }
function xuatSo(){ const {nam,ten,ban,nhap,ky}=kySo(), S_=XL.S, c=S.cfg, cham="..............................................";
  const o=(v,s)=>({v,s}), D=[], G=[]; let soCot=3, cot=[14,52,26], tieu="", tenSheet="", bang=[], tongCot=[], dau=[], maCot=null, ngang=false;
  const tong=(arr,k)=>arr.reduce((a,x)=>a+(typeof k==="function"?k(x):x[k]),0);
  if(TAB_SO==="cp"){ tieu="SỔ CHI PHÍ"; tenSheet="Sổ chi phí"; dau=["Ngày tháng","Diễn giải","Số tiền"];
    bang=nhap.map(t=>[{ngay:t.ngay,s:S_.ngay},o(hienND(t),S_.chu),o(t.so_tien,S_.so)]); tongCot=[[2,tong(nhap,"so_tien")]]; }
  else if(TAB_SO==="th"){ tieu="BẢNG TỔNG HỢP DOANH THU, CHI PHÍ THEO THÁNG"; tenSheet="Tổng hợp tháng"; soCot=7; cot=[13,17,16,15,15,16,17];
    dau=["Kỳ","Doanh thu","Trong đó qua sàn","Phí sàn","Thuế sàn đã khấu trừ","Chi phí","Lãi gộp"]; const r=theoThang(ky);
    bang=r.map(x=>[o(/^\d{4}-\d{2}$/.test(x.k)?"Tháng "+(+x.k.slice(5))+"/"+x.k.slice(0,4):x.k,S_.chu_giua),o(x.dt,S_.so),o(x.san,S_.so),o(x.phi,S_.so),o(x.thue,S_.so),o(x.cp,S_.so),o(x.lai,S_.so)]);
    tongCot=["dt","san","phi","thue","cp","lai"].map((k,i)=>[i+1,tong(r,k)]); }
  else if(TAB_SO==="dx"){ tieu="BẢNG CHI TIẾT ĐỐI SOÁT DOANH THU"; tenSheet="Đối soát"; soCot=8; cot=[11,12,40,15,16,13,13,15]; ngang=true;
    dau=["Mã","Ngày","Diễn giải","Doanh thu","Nguồn","Phí sàn","Thuế sàn","Thực nhận"];
    bang=ban.map(t=>[o("GD"+String(t.id).padStart(5,"0"),S_.chu_giua),{ngay:t.ngay,s:S_.ngay},o(hienND(t),S_.chu),o(t.so_tien,S_.so),o(NGUON[t.nguon]||"",S_.chu_giua),o(t.phi||0,S_.so),o(t.thue||0,S_.so),o(t.so_tien-(t.phi||0)-(t.thue||0),S_.so)]);
    tongCot=[[3,tong(ban,"so_tien")],[5,tong(ban,t=>t.phi||0)],[6,tong(ban,t=>t.thue||0)],[7,tong(ban,t=>t.so_tien-(t.phi||0)-(t.thue||0))]]; }
  else { tieu="SỔ DOANH THU BÁN HÀNG HÓA, DỊCH VỤ"; tenSheet="S1a-HKD"; dau=["Ngày tháng","Giao dịch","Số tiền"]; maCot=["A","B","1"];
    bang=ban.map(t=>[{ngay:t.ngay,s:S_.ngay},o(t.so_tien<0?"Giảm trừ: "+hienND(t):hienND(t),S_.chu),o(t.so_tien,S_.so)]); tongCot=[[2,tong(ban,"so_tien")]]; }
  const L=XL.col(soCot-1), trai=XL.col(Math.max(0,soCot-2)), dong=a=>D.push(a), gop=g=>G.push(g);
  // khối thông tin hộ KD (trái) + mẫu số (phải)
  const rc=soCot>3?soCot-2:2, giuaTrai=XL.col(rc-1), cotPhai=XL.col(rc);
  dong({h:20,o:[o("HỘ, CÁ NHÂN KINH DOANH: "+(c.ten||cham),S_.td)]}); gop(`A1:${giuaTrai}1`);
  dong({h:20,o:[o("Địa chỉ: "+(c.dia_chi||cham),S_.thuong)]}); gop(`A2:${giuaTrai}2`);
  dong({h:20,o:[o("Mã số thuế: "+(c.mst||cham),S_.thuong)]}); gop(`A3:${giuaTrai}3`);
  if(maCot){ D[0].o[2]=o("Mẫu số S1a-HKD",S_.ky_ten); D[1].o[2]=o("(Kèm theo Thông tư số 152/2025/TT-BTC ngày 31/12/2025)",S_.ky_ghi); D[1].h=20; D[2].h=26; gop("C2:C3"); }
  else { D[0].o[rc]=o("Lập ngày "+vn(HOM_NAY.toISOString().slice(0,10)),S_.phai_nghieng); if(rc<soCot-1) gop(`${cotPhai}1:${L}1`); }
  dong({h:10});
  dong({h:26,o:[o(tieu,S_.tieude)]}); gop(`A5:${L}5`);
  dong({h:19,o:[o(`Kỳ kê khai: ${ten} năm ${nam}`,S_.giua_nghieng)]}); gop(`A6:${L}6`);
  dong({h:18,o:[o(`(${kyKhoang(KY)})`,S_.giua_nghieng)]}); gop(`A7:${L}7`);
  const dv=[]; dv[soCot-1]=o("Đơn vị tính: đồng",S_.phai_nghieng); dong({h:18,o:dv});
  dong({h:30,o:dau.map(x=>o(x,S_.dau))});
  if(maCot) dong({h:17,o:maCot.map(x=>o(x,S_.ma_cot))});
  const hangDau=D.length, b0=D.length+1;
  if(bang.length) bang.forEach(r=>dong({o:r}));
  else { const r=Array.from({length:soCot},(_,i)=>o(i?"":"Không có phát sinh trong kỳ",S_.chu_giua)); dong({o:r}); gop(`A${D.length}:${L}${D.length}`); }
  const b1=D.length, rt=Array.from({length:soCot},()=>o("",S_.tong_trong)); rt[tongCot[0][0]-1]=o("Tổng cộng",S_.tong_chu);
  tongCot.forEach(([ci,v])=>{ rt[ci]={v,f:`SUM(${XL.col(ci)}${b0}:${XL.col(ci)}${b1})`,s:S_.tong_so}; }); dong({h:22,o:rt});
  // chỗ ký (nửa phải)
  const kyTu=soCot>3?XL.col(soCot-3):"B", kyO=soCot>3?soCot-3:1;
  dong({h:12}); let r=D.length+1;
  const kyDong=(v,s,h)=>{ const a=[]; a[kyO]=o(v,s); dong({h,o:a}); gop(`${kyTu}${r}:${L}${r}`); r++; };
  kyDong("Ngày ...... tháng ...... năm ...........",S_.ky_ghi,19);
  kyDong(maCot?"NGƯỜI ĐẠI DIỆN HỘ KINH DOANH/CÁ NHÂN KINH DOANH":"NGƯỜI LẬP",S_.ky_ten,19);
  kyDong(maCot?"(Ký, họ tên, đóng dấu nếu có)":"(Ký, họ tên)",S_.ky_ghi,17);
  dong({h:18}); dong({h:18}); dong({h:18}); r+=3;
  kyDong(c.dai_dien||"",S_.ky_ten,20);
  dong({h:10}); r++;
  const gc=[o(maCot?"Ghi chú: số tiền âm là khoản giảm trừ doanh thu (hoàn tiền, trả hàng). Sổ lập từ các giao dịch đã ghi trong Sổ Sách AI.":"Sổ lập từ các giao dịch đã ghi trong Sổ Sách AI.",S_.chu_thich)]; dong({h:28,o:gc}); gop(`A${r}:${L}${r}`);
  const tenF=(maCot?"so-doanh-thu-S1a-HKD":TAB_SO==="cp"?"so-chi-phi":TAB_SO==="dx"?"doi-soat":"tong-hop-thang")+"-"+bodau(ten).replace(/\s+/g,"-")+"-"+nam+".xlsx";
  const data=XL.file({ten:tenSheet,tieude:tieu,cot,dong:D,gop:G,inLap:`${maCot?hangDau-1:hangDau}:${hangDau}`,chan:(c.ten||"")+" · "+tieu,ngang});
  taiFile(tenF,data,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"); log("Xuất sổ",{so:TAB_SO,ky:ten,dinh_dang:"xlsx"}); }
let KN_SEL="";
function knKetQua(kq){ if(kq.loi){ const el=document.getElementById("knkq"); if(el) el.innerHTML=`<div class="alert a-bad" style="margin-top:10px">${ic("stop",24)}<span>${esc(kq.loi)}</span></div>`; return; }
  luu(); render(); toast(`Nạp ${kq.n} giao dịch: ${kq.kq.da_ghi} tự ghi, ${kq.kq.cho_duyet} chờ duyệt${kq.bo?`, bỏ ${kq.bo} dòng đã nạp`:""}`); }
const duoc=k=>{ const n=ME&&ME.cfg&&ME.cfg.nguon; return !n||n.includes(k); };
// ===== SePay: biến động số dư thật qua webhook (patch14) =====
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
  async luuNgay(){ if(LA_DEMO){ luu(); return; } await AUTH.luuNgaySo(S); } };
function gdTuSePay(p){ const chi=p.transferType==="out", x=Math.abs(+p.transferAmount||0), goc=String(p.content||p.description||"").trim(), mo=lamSachND(goc)||goc;
  const gm=String(p.transactionDate||"").match(/(\d{1,2}:\d{2})/);
  const g={ngay:ngayVN(p.transactionDate),gio:gm?gm[1].padStart(5,"0"):"",so_tien:x,nguon:"sao_ke",mo_ta:`${p.gateway||"Ngân hàng"} · ${mo||"(không có nội dung)"}`.slice(0,200),goc:goc.slice(0,250),phi:0,thue:0,ma:"sepay:"+p.id};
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
function spTuDong(){ clearInterval(SP.hen); SP.khoa=""; SP.napK=0; spNapKhoa(); SP.hen=setInterval(()=>{ if(document.visibilityState==="visible") nhanSePay(true); },60000); setTimeout(()=>nhanSePay(true).finally(()=>{ const sot=(S?.tx||[]).filter(g=>g.nguon==="sao_ke"&&g.tt==="cho_duyet"&&!g.aiXong&&g.so_tien>0).slice(-40); if(sot.length) aiSoatTienVao(sot,true); }),1200); }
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
function pKetNoi(){
  S.kn=S.kn||{}; S.dongbo=S.dongbo||[]; [...NH,...SAN].forEach(x=>S.kn[x[0]]=S.kn[x[0]]||{on:false});
  const on=Object.entries(S.kn).filter(([k,v])=>v.on), tong=on.reduce((a,[k,v])=>a+(v.n||0),0);
  const choKN=S.tx.filter(t=>(t.nguon==="sao_ke"||t.nguon==="san")&&(t.tt==="cho_duyet"||t.tt==="trung")).length;
  let h=`<div><div class="ph"><span class="chip">${ic("bank",30)}</span><h1>Ngân hàng & sàn</h1></div><p class="sub">Kết nối một lần, giao dịch tự chảy vào sổ. Khoản chắc chắn thì tự ghi, khoản chưa rõ thì vào Chờ duyệt, tiền sàn chuyển về được đối soát để không tính doanh thu hai lần.</p></div>
  <div class="grid g4">${kpiCard("cloud","Nguồn đang kết nối",`${on.length} / ${NH.length+SAN.length}`,`${on.filter(([k])=>knSrc(k)[3]==="nh").length} ngân hàng · ${on.filter(([k])=>knSrc(k)[3]==="san").length} sàn`,null)}
   ${kpiCard("receipt","Giao dịch đã đồng bộ",`${tong}`,"Từ khi kết nối",null)}${kpiCard("clock","Cần bạn xem",`${choKN} khoản`,`<a href="#cho-duyet">Mở Chờ duyệt</a>`,null)}
   ${kpiCard("cal","Lần cập nhật gần nhất",S.dongbo[0]?S.dongbo[0].t:"Chưa có",S.dongbo[0]?knSrc(S.dongbo[0].k)[1]:"Bấm Cập nhật ở một nguồn",null)}</div>
  ${spCard()}<div class="row" style="justify-content:space-between"><h3 style="margin:0">Ngân hàng</h3>${on.length?`<button class="btn pri" data-act="dbtatca">${ic("cloud",20)}Cập nhật tất cả</button>`:""}</div>
  <div class="grid g4 kngrid">${NH.filter(x=>duoc(x[0])).map(x=>knCard(x[0])).join("")}</div>
  <h3 style="margin:4px 0 0">Sàn thương mại điện tử</h3><div class="grid g4 kngrid">${SAN.filter(x=>duoc(x[0])).map(x=>knCard(x[0])).join("")}<div class="card knnote"><b>Thuế sàn khấu trừ</b><p class="sub" style="font-size:.82rem;margin:.4em 0 0">Từ 01/7/2025, sàn có chức năng thanh toán khấu trừ và nộp thay thuế cho hộ, cá nhân bán hàng (Nghị định 117/2025/NĐ-CP). Với hàng hóa, mức được nêu là 1% GTGT và 0,5% TNCN trên doanh thu. Bản demo dùng 1,5% để ước tính khi báo cáo sàn không có cột thuế. Cần đối chiếu văn bản gốc.</p></div></div>`;
  if(KN_SEL) h+=knChiTiet(KN_SEL);
  h+=doiSoatSan();
  const quen=Object.entries(S.quen||{});
  if(quen.length) h+=`<div class="card"><h3>${ic("user",24)}Người chuyển quen</h3><p class="sub" style="font-size:.84rem">Trợ lý nhớ lựa chọn của bạn ở Chờ duyệt. Tiền từ những người này sẽ tự ghi theo loại đã chọn.</p>${quen.map(([n,l])=>`<div class="tx"><span><b>${esc(n)}</b> ${pill(LOAI[l],LOAI_P[l])}</span><button class="btn sm" data-quenxoa="${esc(n)}">Quên</button></div>`).join("")}</div>`;
  h+=`<div class="card"><h3>${ic("clip",24)}Nhật ký đồng bộ</h3>${S.dongbo.length?`<div class="tblw"><table><thead><tr><th>Lúc</th><th>Nguồn</th><th>Cách</th><th>Số giao dịch</th><th>Tự ghi</th><th>Chờ duyệt</th><th>Nghi trùng</th><th>Tiền sàn về</th></tr></thead><tbody>${S.dongbo.slice(0,12).map(d=>`<tr><td>${d.t}</td><td>${esc(knSrc(d.k)[1])}</td><td>${d.file?"File":"Tự động"}</td><td>${d.n}${d.bo?` <span class="sub">(bỏ ${d.bo} dòng đã nạp)</span>`:""}</td><td>${d.da_ghi}</td><td>${d.cho_duyet}</td><td>${d.trung}</td><td>${d.bo_qua}</td></tr>`).join("")}</tbody></table></div>`:'<p class="sub">Chưa có lần đồng bộ nào.</p>'}</div>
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
     <div class="row" style="margin-top:12px">${v.on?`<button class="btn pri" data-db="${k}">${ic("cloud",20)}Cập nhật ngay</button><button class="btn" data-kntat="${k}">Ngắt kết nối</button>`:`<div class="consent"><b>${esc(s[1])} sẽ cho Sổ Sách AI:</b><ul><li class="ok">Đọc ${s[3]==="nh"?"lịch sử giao dịch: ngày, số tiền, nội dung, mã":"đơn hàng, phí, thuế khấu trừ, tiền chuyển về"}</li><li class="no">Không chuyển tiền, không sửa${s[3]==="nh"?", không xem số dư các tài khoản khác":" đơn hàng hay giá"}</li><li class="no">Không lưu mật khẩu hay mã OTP của bạn</li><li class="ok">Ngắt kết nối bất cứ lúc nào bằng một nút, mọi lần đọc ghi vào Nhật ký</li></ul>
      <label style="display:flex;gap:8px;align-items:center;color:var(--fg);margin-top:8px"><input type="checkbox" id="dongy"> Tôi đồng ý cấp quyền chỉ đọc</label></div><button class="btn pri" data-knbat="${k}" style="margin-top:10px">${ic("lock",20)}Cho phép đọc (giả lập)</button>`}</div>${v.on&&v.capLuc?`<p class="sub" style="font-size:.8rem;margin-top:8px">Quyền: chỉ đọc · cấp lúc ${esc(v.capLuc)}</p>`:""}`
   :c==="file"?`<p class="sub" style="font-size:.86rem">Tải file CSV xuất từ ${s[3]==="nh"?"internet banking (sao kê)":"trang người bán (báo cáo đơn hàng)"}. Trợ lý tự tìm cột <b>Ngày</b>, <b>Số tiền</b> (hoặc <b>Ghi có / Ghi nợ</b>), <b>Nội dung</b>${s[3]==="san"?", <b>Phí</b>, <b>Thuế</b>, <b>Mã đơn</b>":", <b>Mã giao dịch</b>"}, không phân biệt có dấu hay không. Dòng có mã đã nạp sẽ bị bỏ qua.</p>
     <input type="file" id="knfile" data-k="${k}" accept=".csv,text/csv,text/plain"><details style="margin-top:8px"><summary>Hoặc dán nội dung CSV</summary><textarea id="kncsv" rows="5" placeholder="${s[3]==="nh"?"Ngày,Số tiền ghi có,Số tiền ghi nợ,Nội dung,Mã giao dịch\n10/11/2026,450000,,NGUYEN VAN A chuyen tien don ao,FT001":"Mã đơn,Ngày hoàn thành,Thành tiền,Phí sàn,Thuế khấu trừ\nSP001,10/11/2026,350000,42000,5250"}"></textarea><button class="btn sm" data-kncsv="${k}" style="margin-top:6px">Đọc dữ liệu dán vào</button></details><div id="knkq"></div>`
   :`<p class="sub" style="font-size:.86rem">Dán tin nhắn hoặc thông báo biến động số dư, mỗi dòng một tin. Cách này dùng được với mọi ngân hàng.</p><textarea id="knsms" rows="4" placeholder="TK 0123xxx +450,000VND 10/11 ND: NGUYEN VAN A chuyen tien don ao"></textarea><button class="btn sm pri" data-knsms="${k}" style="margin-top:6px">Đọc tin nhắn</button>`}</div>`; }
function doiSoatSan(){ const rows=SAN.map(([k,ten])=>{ const don=S.tx.filter(t=>t.nguon==="san"&&(t.san===k||(!t.san&&k==="shopee"&&false))&&t.tt==="da_ghi");
   const dt=don.reduce((a,t)=>a+t.so_tien,0), phi=don.reduce((a,t)=>a+t.phi,0), thue=don.reduce((a,t)=>a+t.thue,0), ve=S.tx.filter(t=>t.ds===k).reduce((a,t)=>a+t.so_tien,0);
   return {k,ten,n:don.length,dt,phi,thue,thuc:dt-phi-thue,ve}; }).filter(r=>r.n||r.ve);
  if(!rows.length) return "";
  return `<div class="card"><h3>${ic("search",24)}Đối soát tiền sàn với ngân hàng</h3><p class="sub" style="font-size:.84rem">Sàn chuyển tiền về theo đợt, gộp nhiều đơn và đã trừ phí, thuế. Khoản đó không phải doanh thu mới nên không cộng lại vào sổ.</p>
   <div class="tblw"><table><thead><tr><th>Sàn</th><th>Đơn</th><th>Doanh thu đơn</th><th>Phí sàn</th><th>Thuế sàn khấu trừ</th><th>Thực nhận dự kiến</th><th>Đã về tài khoản</th><th>Còn chờ về</th></tr></thead><tbody>${rows.map(r=>`<tr><td><span class="row" style="flex-wrap:nowrap;gap:8px">${mono(r.k,26)}${esc(r.ten)}</span></td><td>${r.n}</td><td>${tien(r.dt)}</td><td>${tien(r.phi)}</td><td>${tien(r.thue)}</td><td><b>${tien(r.thuc)}</b></td><td>${tien(r.ve)}</td><td>${r.thuc-r.ve>0?pill(tien(r.thuc-r.ve),"p-warn"):pill("Đã khớp","p-ok")}</td></tr>`).join("")}</tbody></table></div></div>`; }

// ===== Trang =====
const PAGES_SELLER=[["tro-ly","chat","Trợ lý ghi sổ","Hằng ngày"],["tong-quan","home","Tổng quan","Hằng ngày"],["cho-duyet","check","Chờ duyệt","Hằng ngày"],
  ["so-sach","ledger","Sổ doanh thu – chi phí","Sổ sách"],["ket-noi","bank","Ngân hàng & sàn","Sổ sách"],["giao-dich","receipt","Tất cả giao dịch","Sổ sách"],["nhac-viec","bell","Nhắc việc","Sổ sách"],
  ["hoi-dap","law","Hỏi đáp quy định","Hỗ trợ"],["cai-dat","gear","Cài đặt","Hỗ trợ"]];
const PAGES_ADMIN=[["quan-tri","shield","Bảng điều khiển","Quản trị"],["tai-khoan","user","Tài khoản & hộ KD","Quản trị"],["van-ban","doc","Văn bản pháp lý","Quản trị"],["quy-tac","sliders","Quy tắc phân loại","Quản trị"],
  ["nhat-ky","clip","Nhật ký","Quản trị"],["nhat-ky-ai","spark","Nhật ký AI","Quản trị"]];
const cho = () => S.tx.filter(t=>t.tt==="cho_duyet"||t.tt==="trung");
// Giao diện: sáng/tối + cỡ chữ, lưu trên máy
const MAU_CHU_DAO=[["xanh","Xanh dương","#2667FF","#BDE0FE"],["tim","Tím","#6A4FE0","#DCD3FF"],["la","Xanh lá","#18874F","#C7EDD7"],["cam","Cam đào","#D4562A","#FFD9C7"],["hong","Hồng","#C93A72","#FFD3E3"],["xam","Xám than","#3F4A5A","#DDE1E7"]];
let GD={theme:"auto",fs:1,mau:"xanh",pet:true}; try{ GD={...GD,...JSON.parse(localStorage.getItem("sosach_gd")||"{}")}; }catch(_){}
function apGiaoDien(){ const r=document.documentElement; if(GD.theme==="auto") delete r.dataset.theme; else r.dataset.theme=GD.theme; r.style.setProperty("--fs",GD.fs); if(!GD.mau||GD.mau==="xanh"||!MAU_CHU_DAO.some(m=>m[0]===GD.mau)) delete r.dataset.mau; else r.dataset.mau=GD.mau; }
function luuGD(){ try{ localStorage.setItem("sosach_gd",JSON.stringify(GD)); }catch(_){} apGiaoDien(); }
function laToi(){ return GD.theme==="dark"||(GD.theme==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches); }
apGiaoDien();
const foot = "";

function ring(p,col,size=110){ const v=Math.max(0,Math.min(p,100));
  return `<div class="ring" style="max-width:${size}px"><svg viewBox="0 0 42 42"><circle class="trk" cx="21" cy="21" r="16" fill="none" stroke-width="5"/><circle class="val" cx="21" cy="21" r="16" fill="none" stroke="${col}" stroke-width="5" pathLength="100" stroke-dasharray="${v} 100"/></svg><b data-count="${p}" data-fmt="pct">${p.toFixed(1)}%</b></div>`; }
function gauge(p,mocs=[.8]){ const v=Math.max(0,Math.min(p,1.2)), ang=-90+Math.min(v,1)*180;
  const arc=(a0,a1)=>{const r=80,c=100,p0=[c+r*Math.cos(Math.PI*(1+a0)),100+r*Math.sin(Math.PI*(1+a0))],p1=[c+r*Math.cos(Math.PI*(1+a1)),100+r*Math.sin(Math.PI*(1+a1))];return `M${p0[0].toFixed(1)},${p0[1].toFixed(1)}A${r},${r} 0 0 1 ${p1[0].toFixed(1)},${p1[1].toFixed(1)}`;};
  return `<div class="gauge"><svg viewBox="0 0 200 118" role="img" aria-label="Đồng hồ đo doanh thu so với ngưỡng"><path d="${arc(0,1)}" fill="none" stroke="var(--hair)" stroke-width="18" stroke-linecap="round"/><path d="${arc(0,1)}" fill="none" stroke="url(#gauge)" stroke-width="18" stroke-linecap="round" opacity=".9"/>
   ${mocs.map(m=>`<line x1="${(100+80*Math.cos(Math.PI*(1+m))).toFixed(1)}" y1="${(100+80*Math.sin(Math.PI*(1+m))).toFixed(1)}" x2="${(100+58*Math.cos(Math.PI*(1+m))).toFixed(1)}" y2="${(100+58*Math.sin(Math.PI*(1+m))).toFixed(1)}" stroke="var(--fg)" stroke-width="2" opacity=".55"/>`).join("")}
   <g class="needle" data-a="${ang}" style="transform:rotate(-90deg)"><path d="M97 100 L100 34 L103 100 Z" fill="var(--fg)"/></g><circle cx="100" cy="100" r="9" fill="url(#gc)" stroke="var(--fg)" stroke-width="2.5"/></svg>
   <div class="gv" data-count="${p*100}" data-fmt="pct">${(p*100).toFixed(1)}%</div><div class="gl">của ngưỡng</div></div>`; }
function spark(vals,col){ if(vals.length<2) return ""; const mx=Math.max(...vals,1), W=120,H=40;
  const pts=vals.map((v,i)=>[i/(vals.length-1)*W, H-4-(v/mx)*(H-10)]);
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="areafill" d="M0,${H}L${pts.map(p=>p.map(n=>n.toFixed(1)).join(",")).join("L")}L${W},${H}Z" fill="${col}" opacity=".18"/><polyline class="drawline" pathLength="1" points="${pts.map(p=>p.map(n=>n.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${col}" stroke-width="2.2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`; }
function kpiCard(icon,label,val,sub,sp,col){ return `<div class="card kpi"><div class="top"><span class="chip">${ic(icon,30)}</span><div class="dots"><i style="background:var(--c1)"></i><i style="background:var(--c2)"></i><i style="background:var(--c3)"></i></div></div><div class="l">${label}</div><div class="v" ${typeof val==="number"?`data-count="${val}"`:""}>${typeof val==="number"?gon(val):val}</div><div class="s">${sub}</div>${sp?spark(sp,col):""}</div>`; }
function kenhCard(ban){
  const g={}, sanCt={}; ban.forEach(t=>{ const k=kenhCua(t), n=NHOM_KENH[k]; g[n]=g[n]||{v:0,n:0}; g[n].v+=t.so_tien; if(t.so_tien>0) g[n].n++; if(n==="san") sanCt[k]=(sanCt[k]||0)+t.so_tien; });
  const tot=Object.values(g).reduce((a,x)=>a+x.v,0)||1, ds=Object.entries(g).sort((a,b)=>b[1].v-a[1].v);
  const vSan=(g.san||{v:0}).v, vTu=tot-vSan-((g.khac||{v:0}).v);
  return `<div class="card"><h3>${ic("coin",24)}Doanh thu theo kênh bán</h3>
   <div class="kenhbar">${ds.map(([n,x])=>`<i style="width:${Math.max(x.v/tot*100,0)}%;background:${NHOM_KENH_MAU[n]}" title="${NHOM_KENH_TEN[n]}"></i>`).join("")}</div>
   ${ds.map(([n,x])=>`<div class="kenhrow"><span class="dot" style="background:${NHOM_KENH_MAU[n]}"></span><div><b>${NHOM_KENH_TEN[n]}</b>${n==="san"?`<div class="sub" style="font-size:.76rem">${Object.entries(sanCt).map(([k,v])=>`${KENH[k]} ${gon(v)}`).join(" · ")}</div>`:""}<div class="sub" style="font-size:.76rem">${x.n} đơn · TB ${gon(x.n?x.v/x.n:0)}/đơn</div></div><div class="n"><b>${gon(x.v)}</b><div class="sub" style="font-size:.76rem">${(x.v/tot*100).toFixed(0)}%</div></div></div>`).join("")}
   <div class="sub" style="font-size:.78rem;margin-top:8px;line-height:1.45">Sàn đã khấu trừ thuế thay trên <b>${gon(vSan)}</b> (NĐ 117/2025/NĐ-CP). Phần tự bán qua website, mạng xã hội, tại quầy (<b>${gon(Math.max(vTu,0))}</b>) bạn tự kê khai.${g.khac?` Còn ${gon(g.khac.v)} chưa rõ kênh, sửa ở Chờ duyệt hoặc Tất cả giao dịch.`:""}</div></div>`; }
function pTongQuan(){
  const tq=tongQuan(S.heso), tq0=tongQuan(1), ten=S.cfg.ten||"bạn";
  let h=`<div class="hero"><span class="heroic">${ic("spark",68)}</span><h1>Chào ${esc(ten)} <span class="demo-tag">Bản demo</span></h1><p>Hôm nay ${vn(iso(HOM_NAY))}. Gửi gì vào cũng được: tin nhắn chốt đơn, sao kê, báo cáo sàn. Trợ lý tự biến thành sổ sách.</p></div>`;
  if(!S.tx.length) return h+`<div class="grid g4">${[["chat","Gửi chứng từ","Tin nhắn, sao kê, báo cáo sàn"],["check","Bấm xác nhận","Trợ lý hỏi lại khi không chắc"],["ledger","Tự ghi sổ","Sổ doanh thu mẫu S1a-HKD"],["bell","Xem cảnh báo","Ngày dự kiến chạm ngưỡng"]].map(([i,t,d])=>`<div class="card"><span class="chip">${ic(i,30)}</span><h3 style="margin:12px 0 2px">${t}</h3><p class="sub" style="font-size:.86rem">${d}</p></div>`).join("")}</div>
   <div class="card"><h3>Bắt đầu trong 3 phút</h3><p class="sub">Nạp dữ liệu mẫu: shop thời trang khoảng 40 triệu/tháng từ tháng 1, kèm vài tin nhắn, sao kê và đơn sàn tuần này để thấy cách đối soát.</p><div class="row" style="margin-top:10px"><button class="btn pri" data-act="mau">${ic("spark",20)}Nạp dữ liệu mẫu</button><a class="btn" href="#tro-ly" style="text-decoration:none">${ic("chat",20)}Tự nhập giao dịch đầu tiên</a></div></div>`+foot;
  const nam=String(HOM_NAY.getFullYear()), rows=theoThang(S.tx.filter(t=>t.ngay.startsWith(nam)));
  const thang=iso(HOM_NAY).slice(0,7), dtThang=S.tx.filter(t=>t.tt==="da_ghi"&&t.loai==="ban_hang"&&t.ngay.startsWith(thang)).reduce((s,t)=>s+t.so_tien,0);
  let lk=0; const cum=rows.map(r=>lk+=r.dt);
  h+=`<div class="grid g4">${kpiCard("coin","Doanh thu lũy kế năm",tq.lk,tien(tq.lk),cum,"var(--c1)")}${kpiCard("cal","Doanh thu tháng này",dtThang,`Trung bình ${gon(tq0.tb)}/ngày`,rows.map(r=>r.dt),"var(--c3)")}
   ${kpiCard("trend","Lãi gộp ước tính",tq.lai,`Chi phí ${gon(tq.cp)} · phí sàn ${gon(tq.phi)}`,rows.map(r=>Math.max(r.lai,0)),"var(--c4)")}${kpiCard("clock","Cần bạn xác nhận",`${cho().length} khoản`,`<a href="#cho-duyet">Mở Chờ duyệt</a>`,null)}</div>`;
  const dkp=Math.min(tq.dk/S.cfg.nguong,1)*100, mau=tq.muc==="da_vuot"?"var(--bad)":tq.muc==="sap_cham"?"var(--c2)":"var(--c1)";
  const mocs=mocCB();
  h+=`<div class="card meter"><div class="gaugebox">${gauge(tq.tl,mocs)}<div><h3 style="margin:0">Doanh thu lũy kế so với ngưỡng ${gon(S.cfg.nguong)}/năm</h3><p class="sub" style="font-size:.86rem">Các vạch là mốc cảnh báo ${mocs.map(m=>Math.round(m*100)+"%").join(" · ")}. <a href="#cai-dat">Chỉnh ngưỡng và mốc</a></p>
   <div class="track"><div class="fill" style="width:${Math.min(tq.tl,1)*100}%;background:${mau}"></div>${mocs.map((m,i)=>`<div class="mk" style="left:${m*100}%"></div>${i===mocs.length-1?`<div class="ml" style="left:${m*100}%">${mocs.map(x=>Math.round(x*100)).join("/")}%</div>`:""}`).join("")}<div class="mk" style="left:${dkp}%;background:${mau};opacity:.5;width:3px"></div></div>
   <div class="info"><span>Đã ghi: <b>${tien(tq.lk)}</b></span><span>Dự kiến cả năm: <b>${tien(tq.dk)}</b></span><span>Còn tới ngưỡng: <b>${tien(Math.max(S.cfg.nguong-tq.lk,0))}</b></span></div></div></div></div>`;
  const kns=Object.entries(S.kn||{}).filter(([k,v])=>v.on), cu=kns.filter(([k,v])=>!v.lastTs||Date.now()-v.lastTs>3*864e5);
  if(!kns.length) h+=`<div class="alert a-warn">${ic("bank",26)}<span><b>Số liệu chỉ gồm những gì bạn tự nhập.</b> Chưa kết nối ngân hàng hay sàn nào, nên các khoản chưa nhập sẽ không có ở đây. <a href="#ket-noi">Kết nối ngân hàng & sàn</a></span></div>`;
  else if(cu.length) h+=`<div class="alert a-warn">${ic("clock",26)}<span><b>Có nguồn lâu chưa cập nhật:</b> ${cu.map(([k])=>esc(knSrc(k)[1])).join(", ")} (quá 3 ngày). Con số bên dưới có thể thiếu. <a href="#ket-noi">Cập nhật ngay</a></span></div>`;
  if(tq.muc==="da_vuot") h+=`<div class="alert a-bad">${ic("stop",26)}<span><b>Đã vượt ngưỡng.</b> Cần kiểm tra nghĩa vụ thuế và hóa đơn điện tử với cơ quan thuế.</span></div>`;
  else if(tq.muc==="sap_cham") h+=`<div class="alert ${tq.moc>=3?"a-bad":"a-warn"}">${ic("warn",26)}<span><b>${tq.moc?`${TEN_MOC[Math.min(tq.moc,3)-1]}: đã qua mốc ${Math.round(mocs[tq.moc-1]*100)}% ngưỡng.`:"Sắp chạm ngưỡng."}</b> ${tq.cham?`Dự kiến chạm vào ngày <b>${vn(iso(tq.cham))}</b>. `:""}Nên chuẩn bị sổ sách, chứng từ và hỏi cơ quan thuế về nghĩa vụ khi vượt ngưỡng.</span></div>`;
  else h+=`<div class="alert a-ok">${ic("check",26)}<span><b>An toàn.</b> Với tốc độ bán này, năm nay chưa chạm ngưỡng. Vẫn cần ghi sổ đầy đủ theo quy định.</span></div>`;
  h+=tienVaoCard(nam);
  h+=`<div class="card"><div class="grid g2" style="align-items:center"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><span class="chip">${ic("orb",30)}</span><div><b>Giả lập kịch bản</b><div class="sub" style="font-size:.85rem">Từ nay doanh thu mỗi ngày bằng <b>${S.heso.toFixed(1)}×</b> hiện tại. Dự báo dùng trung bình ngày, chưa tính mùa vụ. Thử hạ ngưỡng ở Cài đặt để xem cảnh báo.</div></div></div>
   <input id="heso" type="range" min="0.5" max="4" step="0.1" value="${S.heso}" aria-label="Hệ số giả lập"></div></div>`;
  const ban=S.tx.filter(t=>t.tt==="da_ghi"&&t.loai==="ban_hang"&&t.ngay.startsWith(nam)); const bn={}; ban.forEach(t=>bn[t.nguon]=(bn[t.nguon]||0)+t.so_tien);
  const tot=Object.values(bn).reduce((a,b)=>a+b,0)||1, cols=["var(--c1)","var(--c3)","var(--c2)","var(--c4)","var(--muted)"], icn={tin_nhan:"chat",san:"bag",tien_mat:"coin",sao_ke:"ledger",anh:"cloud"};
  h+=`<div class="grid g32"><div class="card"><h3>${ic("chart",24)}Doanh thu, chi phí, lãi gộp theo tháng</h3><div class="legend"><span><i style="background:var(--c1)"></i>Doanh thu</span><span><i style="background:var(--c2)"></i>Chi phí</span><span><i style="background:var(--c3)"></i>Lãi gộp</span></div>${barChart(rows)}</div>
   ${kenhCard(ban)}</div>`;
  h+=`<div class="card"><h3>${ic("trend",24)}Đường doanh thu lũy kế và dự báo chạm ngưỡng</h3><div class="legend"><span><i style="background:var(--c1)"></i>Thực tế</span><span><i style="background:var(--c2)"></i>Dự báo</span><span><i style="background:var(--bad)"></i>Ngưỡng</span></div>${lineChart(tq)}</div>`;
  const gan=[...S.tx].filter(t=>t.tt!=="bo_qua").sort((a,b)=>b.ngay.localeCompare(a.ngay)||b.id-a.id).slice(0,6);
  const nh=S.nhac.filter(n=>!n.xong).slice(0,4);
  h+=`<div class="grid g32"><div class="card"><h3>${ic("receipt",24)}Giao dịch gần đây</h3>${gan.map(txRow).join("")}</div><div class="card"><h3>${ic("bell",24)}Việc cần làm</h3>${nh.length?nh.map(n=>`<div class="tx"><span>${esc(n.nd)}</span>${pill(vn(n.han),n.han<iso(HOM_NAY)?"p-bad":"p-info")}</div>`).join(""):'<p class="sub">Không có việc tồn.</p>'}</div></div>`;
  return h+foot;
}
function ttPill(t){ if(t.ds) return pill("Tiền sàn về, đã đối soát","p-info"); return (t.tt==="da_ghi"&&t.loai==="ca_nhan")?pill("Đã lọc ra, không vào sổ","p-mute"):pill(TT[t.tt],TT_P[t.tt]); }
function txRow(t){ return `<div class="tx"><div class="row" style="flex-wrap:nowrap;align-items:flex-start;gap:10px">${ic({ban_hang:"bag",nhap_hang:"box",ca_nhan:"family",khac:"orb"}[t.loai]||"orb",30)}<div>${loaiPill(t)}${t.loai==="ban_hang"&&kenhCua(t)!=="khac"?pill(KENH[kenhCua(t)],"p-info"):""}${ttPill(t)}${aiPill(t)}<div class="d">${vn(t.ngay)}${gioTx(t)?" "+gioTx(t):""} · ${NGUON[t.nguon]||t.nguon} · ${esc(hienND(t).slice(0,70))}</div></div></div><div class="a">${tien(t.so_tien)}</div></div>`; }

let PET={tt:"cho",msg:""}, THEM_LOAI=false;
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
function pTroLy(){
  const hoi=S.tx.filter(t=>S.hoi.includes(t.id)&&(t.tt==="cho_duyet"||t.tt==="trung"));
  let c=S.chat.map((m,i)=>`<div class="msg ${m.me?"me":""} ${i>=S.chat.length-2&&NEWMSG?"new":""}"><div class="who">${m.me?"Bạn":"Bé Sổ"}</div>${m.t}${m.ids?`<div style="margin-top:6px">${S.tx.filter(t=>m.ids.includes(t.id)).map(txRow).join("")}</div>`:""}</div>`).join("");
  c+=hoi.map(hoiCard).join("");
  const _cu=[].map(t=>`<div class="msg"><div class="who">Trợ lý</div>${t.tt==="trung"
    ?`Khoản <b>${tien(t.so_tien)}</b> ngày ${vn(t.ngay)} <i>(${esc(t.mo_ta.slice(0,60))})</i> giống giao dịch GD${String(t.trung).padStart(5,"0")} đã có. Có phải cùng một lần bán không?<div class="row" style="margin-top:8px"><button class="btn sm" data-xn="${t.id}:bo_qua">Đúng, bỏ khoản này</button><button class="btn sm" data-xn="${t.id}:da_ghi">Không, là đơn khác</button></div>`
    :`Khoản <b>${tien(t.so_tien)}</b> ngày ${vn(t.ngay)} <i>(${esc(t.mo_ta.slice(0,60))})</i> là tiền gì vậy bạn?${t.ly_do?`<div class="sub" style="font-size:.82rem;margin-top:2px">AI hiểu: ${esc(t.ly_do)}${t.loai&&t.loai!=="khac"?` · đoán là <b>${LOAI[t.loai]}</b>`:""}</div>`:""}<div class="row" style="margin-top:8px"><button class="btn sm" data-xn="${t.id}:da_ghi:ban_hang">${ic("bag",20)}Bán hàng</button><button class="btn sm" data-xn="${t.id}:da_ghi:nhap_hang">${ic("box",20)}Nhập hàng</button><button class="btn sm" data-xn="${t.id}:da_ghi:ca_nhan">${ic("family",20)}Cá nhân</button><button class="btn sm" data-xn="${t.id}:bo_qua">Bỏ qua</button></div>`}</div>`).join("");
  const goiY=["đơn shopee 2 váy 650k","khách đặt qua web 1tr2","live facebook chốt 5 đơn 2tr","bán hai áo ba trăm nghìn tiền mặt","nhập hàng 3 triệu","mẹ gửi 2tr"];
  const homnay=iso(HOM_NAY), banHN=S.tx.filter(t=>t.tt==="da_ghi"&&t.loai==="ban_hang"&&t.ngay===homnay).reduce((a,t)=>a+t.so_tien,0), tq=tongQuan(1);
  const st=DANG_DOC?"nghi":PET.tt;
  return `<div class="trohead"><div><div class="ph"><span class="chip">${ic("chat",30)}</span><h1>Trợ lý ghi sổ</h1></div><p class="sub">Nhắn như nhắn bạn bè. Bé Sổ ở góc màn hình là trợ lý hỏi đáp riêng: bấm vào để hỏi luật thuế hoặc cách dùng.</p></div>
    <div class="petstat"><div class="mini"><div class="l">Bán hôm nay</div><b>${gon(banHN)}</b></div><div class="mini"><div class="l">Chờ duyệt</div><b>${cho().length} khoản</b></div><div class="mini"><div class="l">So với ngưỡng</div><b>${(tq.tl*100).toFixed(1)}%</b></div></div></div>
  <div class="card chatcard"><div class="chat" id="chat">${c}</div>
   ${themLoaiHtml()}
   <div class="goiy" aria-label="Gợi ý thử nhanh">${goiY.map(g=>`<button class="btn sm" data-goiy="${esc(g)}">${esc(g)}</button>`).join("")}<button class="btn sm ghost themloai" data-act="themloai">＋ Loại riêng</button></div>
   <div class="chatin"><textarea id="o" placeholder="Nhắn Bé Sổ: bán gì, chi gì… hoặc gửi ảnh biên lai" aria-label="Tin nhắn"></textarea><input type="file" id="fanh" accept="image/*" hidden><button class="btn sm ghost" data-act="anh" title="Gửi ảnh biên lai, hóa đơn, đơn sàn" aria-label="Gửi ảnh">${ic("cam",24)}</button><button class="btn sm ghost ${NGHE?"dangnghe":""}" data-act="mic" title="Nói giao dịch" aria-label="Nhập bằng giọng nói">${ic("mic",24)}</button><button class="btn pri" data-act="gui" aria-label="Gửi">${ic("send",22)}Gửi</button></div>
   <p class="sub" style="font-size:.78rem;margin:8px 4px 0">Ảnh được AI nhận dạng là biên lai, hóa đơn hay đơn sàn rồi mới đọc số tiền; khoản đọc từ ảnh luôn chờ bạn duyệt. Nói: bấm micro (Chrome, Edge, Safari).</p></div>`+foot;
}
function pChoDuyet(){
  const ds=cho();
  let h=`<div><div class="ph"><span class="chip">${ic("check",30)}</span><h1>Chờ duyệt</h1></div><p class="sub">Bé Sổ chưa chắc những khoản này. Xem nhanh rồi bấm Ghi sổ, cần thì bấm Sửa.</p></div>`;
  if(!ds.length) return h+`<div class="card cdtrong">${ic("check",56)}<b>Không còn khoản nào cần duyệt</b><span class="sub">Khoản mới mà Bé Sổ chưa chắc sẽ hiện ở đây.</span><a class="btn" href="#tro-ly" style="text-decoration:none">${ic("chat",20)}Về Trợ lý</a></div>`+foot;
  const doan=ds.filter(t=>t.tt==="cho_duyet"&&t.loai!=="khac"&&!t.lech&&!(t.ai&&t.ai.nghi)), tong=ds.reduce((a,t)=>a+t.so_tien,0), trung=ds.filter(t=>t.tt==="trung").length, chuaRo=ds.filter(t=>t.loai==="khac").length;
  h+=`<div class="card cdtom"><div class="cdso"><div><span class="l">Cần duyệt</span><b>${ds.length} khoản</b></div><div><span class="l">Tổng tiền</span><b>${tien(tong)}</b></div><div><span class="l">Chưa rõ loại</span><b>${chuaRo}</b></div><div><span class="l">Nghi trùng</span><b>${trung}</b></div></div>${doan.length?`<button class="btn pri" data-act="duyetnhanh">${ic("check",20)}Ghi nhanh ${doan.length} khoản đã đoán loại</button>`:""}</div>`;
  const ICL={ban_hang:"bag",nhap_hang:"box",ca_nhan:"family",khac:"spark"};
  return h+`<div class="cdds">`+ds.map(t=>{ const g=S.tx.find(x=>x.id===t.trung), mo=SUA.has(t.id), ke=kenhCua(t), pt=Math.round((t.tc||0)*100), mt=String(hienND(t)||"").trim(), moTa=mt&&mt.replace(/\D/g,"")!==String(Math.abs(t.so_tien))?mt:"";
    return `<article class="card cd ${t.tt==="trung"?"cdtrung":""} ${mo?"mo":""}"><div class="cdmain">
     <span class="cdic l-${t.loai}">${ic(ICL[t.loai]||"spark",30)}</span>
     <div class="cdnd"><div class="cdtop"><b class="cdtien ${t.so_tien<0?"am":""}">${tien(t.so_tien)}</b>${t.loai!=="khac"?pill((t.loai==="ca_nhan"&&!t.nhan?"Tiền cá nhân":(tenNhan(t)||LOAI[t.loai]))+" · đoán",t.loai==="ca_nhan"?"p-cn":LOAI_P[t.loai]):pill("Chưa rõ loại","p-vio")}${t.loai==="ban_hang"&&ke!=="khac"?pill(KENH[ke],"p-info"):""}</div>
      ${moTa?`<div class="cdmt">“${esc(moTa)}”</div>`:""}
      <div class="cdmeta">${ic("cal",16)}${vn(t.ngay)}<span>·</span>${NGUON[t.nguon]||t.nguon}<span>·</span><span class="tcbar" title="Độ chắc chắn của AI"><i style="width:${pt}%;background:${pt>=80?"#62C3A7":pt>=60?"#F2BE45":"#EE8099"}"></i></span>AI chắc ${pt}%</div>
      ${t.ly_do?`<div class="cdai">${ic("spark",16)}<span>${esc(t.ly_do)}</span></div>`:""}
      ${t.ai&&t.qt?`<div class="cdlop"><span><small>Lớp 1 · Bộ quy tắc</small><b>${LOAI[t.qt.loai]}</b> ${Math.round(t.qt.tc*100)}%</span><span><small>Lớp 2 · AI ${esc(t.ai.model||"Gemini")}</small><b>${LOAI[t.ai.loai]}</b> ${Math.round(t.ai.tc*100)}%</span>${(t.ai.dau_hieu||[]).length?`<span class="cddh">Dấu hiệu: ${t.ai.dau_hieu.map(x=>`<i>${esc(x)}</i>`).join("")}</span>`:""}</div>`:""}
      ${t.ai&&t.ai.nghi?`<div class="cdai warn">${ic("warn",16)}<span>Nội dung chuyển khoản có câu giống lệnh điều khiển AI. Hệ thống không tự ghi, bạn kiểm tra giúp.</span></div>`:""}
      ${t.tt==="trung"?`<div class="cdai warn">${ic("warn",16)}<span>Giống GD${String(t.trung).padStart(5,"0")}: ${esc(g?g.mo_ta:"")}</span></div>`:""}</div>
     <div class="cdbtn"><button class="btn pri" data-ghi="${t.id}">${ic("check",18)}Ghi sổ</button><button class="btn ${mo?"on":""}" data-act="suagd" data-id="${t.id}" aria-expanded="${mo}">${ic("sliders",18)}${mo?"Xong":"Sửa"}</button><button class="btn ghost" data-xn="${t.id}:bo_qua">${t.tt==="trung"?"Trùng, bỏ":"Bỏ qua"}</button></div></div>
    <div class="dsua" ${mo?"":"hidden"}><div class="fld"><label for="st${t.id}">Số tiền</label><input id="st${t.id}" type="number" step="1000" value="${t.so_tien}"></div><div class="fld"><label for="ng${t.id}">Ngày</label><input id="ng${t.id}" type="date" value="${t.ngay}"></div>
     <div class="fld"><label for="lo${t.id}">Loại</label><select id="lo${t.id}">${Object.entries(LOAI).map(([k,v])=>`<option value="${k}" ${k===t.loai&&!t.nhan?"selected":""}>${v}</option>`).join("")}${loaiRieng().map(r=>`<option value="r:${r.id}" ${t.nhan===r.id?"selected":""}>${esc(r.ten)} (${LOAI[r.nhom]})</option>`).join("")}</select></div>
     <div class="fld"><label for="ke${t.id}">Kênh bán</label><select id="ke${t.id}">${Object.entries(KENH).map(([k,v])=>`<option value="${k}" ${k===ke?"selected":""}>${v}</option>`).join("")}</select></div></div></article>`; }).join("")+`</div>`+foot;
}
let KY="ca-nam", TAB_SO="s1a", SO_XEP="cu", SO_TIM=""; const SUA=new Set();
function kySo(){
  const nam=String(HOM_NAY.getFullYear()); let tu=nam+"-01-01", den=nam+"-12-31", ten="Cả năm";
  if(KY.startsWith("q")){ const q=+KY[1]; tu=`${nam}-${String(3*q-2).padStart(2,"0")}-01`; den=`${nam}-${String(3*q).padStart(2,"0")}-31`; ten="Quý "+q; }
  if(KY.startsWith("t")){ const m=+KY.slice(1); tu=`${nam}-${String(m).padStart(2,"0")}-01`; den=`${nam}-${String(m).padStart(2,"0")}-31`; ten="Tháng "+m; }
  const timKhop=timSo(SO_TIM), huong=SO_XEP==="moi"?-1:1;
  const ky=S.tx.filter(t=>t.tt==="da_ghi"&&t.ngay>=tu&&t.ngay<=den&&timKhop(t)).sort((a,b)=>huong*(a.ngay.localeCompare(b.ngay)||gioTx(a).localeCompare(gioTx(b))||a.id-b.id));
  return {nam,ten,ky,ban:ky.filter(t=>t.loai==="ban_hang"),nhap:ky.filter(t=>t.loai==="nhap_hang")}; }
/* Tìm trong sổ: "11/12", "1/12/2026", "12/2026", "thang 12", hoặc chữ trong diễn giải */
function timSo(q){ q=String(q||"").trim(); if(!q) return ()=>true; const qb=bodau(q);
  let m=qb.match(/^(?:ngay\s*)?(\d{1,2})[\/\-.](\d{1,2})(?:[\/\-.](\d{2,4}))?$/);
  if(m&&!(m[2].length<=2&&+m[2]>12)&&!(+m[1]>31)){ if(!m[3]&&+m[2]<=12&&+m[1]<=31){ const d=m[1].padStart(2,"0"), th=m[2].padStart(2,"0"); return t=>{ const [Y,M,D]=t.ngay.split("-"); return D===d&&M===th; }; }
    if(m[3]){ const d=m[1].padStart(2,"0"), th=m[2].padStart(2,"0"), y=m[3].length===2?"20"+m[3]:m[3]; return t=>{ const [Y,M,D]=t.ngay.split("-"); return D===d&&M===th&&Y===y; }; } }
  m=qb.match(/^(?:thang\s*)?(\d{1,2})[\/\-.](\d{4})$/)||qb.match(/^thang\s*(\d{1,2})$/);
  if(m){ const th=m[1].padStart(2,"0"), y=m[2]||""; return t=>{ const [Y,M]=t.ngay.split("-"); return M===th&&(!y||Y===y); }; }
  return t=>bodau(hienND(t)+" "+(t.goc||"")+" "+t.mo_ta+" "+vn(t.ngay)).includes(qb); }
function pSoSach(){
  const nam=String(HOM_NAY.getFullYear()); let tu=nam+"-01-01", den=nam+"-12-31", ten="Cả năm";
  if(KY.startsWith("q")){ const q=+KY[1]; tu=`${nam}-${String(3*q-2).padStart(2,"0")}-01`; den=`${nam}-${String(3*q).padStart(2,"0")}-31`; ten="Quý "+q; }
  if(KY.startsWith("t")){ const m=+KY.slice(1); tu=`${nam}-${String(m).padStart(2,"0")}-01`; den=`${nam}-${String(m).padStart(2,"0")}-31`; ten="Tháng "+m; }
  const timKhop=timSo(SO_TIM), huong=SO_XEP==="moi"?-1:1;
  const ky=S.tx.filter(t=>t.tt==="da_ghi"&&t.ngay>=tu&&t.ngay<=den&&timKhop(t)).sort((a,b)=>huong*(a.ngay.localeCompare(b.ngay)||gioTx(a).localeCompare(gioTx(b))||a.id-b.id));
  const ban=ky.filter(t=>t.loai==="ban_hang"), nhap=ky.filter(t=>t.loai==="nhap_hang"), sum=a=>a.reduce((s,t)=>s+t.so_tien,0);
  const opts=[["ca-nam","Cả năm"],["q1","Quý 1"],["q2","Quý 2"],["q3","Quý 3"],["q4","Quý 4"],...Array.from({length:12},(_,i)=>["t"+(i+1),"Tháng "+(i+1)])];
  let h=`<div><div class="ph"><span class="chip">${ic("ledger",30)}</span><h1>Sổ sách</h1></div><p class="sub">Sổ doanh thu theo mẫu S1a-HKD, sổ chi phí và bảng đối soát.</p></div>
  <div class="row"><div style="width:180px"><label for="ky">Kỳ (năm ${nam})</label><select id="ky">${opts.map(([k,v])=>`<option value="${k}" ${k===KY?"selected":""}>${v}</option>`).join("")}</select></div><div style="flex:1;min-width:220px;max-width:340px"><label for="sotim">Tìm theo ngày, tháng hoặc nội dung</label><input id="sotim" type="text" enterkeyhint="search" value="${esc(SO_TIM)}" placeholder="vd: 11/12, 12/2026, tiền hoa"></div><div style="align-self:flex-end"><label>Thứ tự</label><div class="seg">${[["moi","Mới nhất trước"],["cu","Cũ nhất trước"]].map(([k,v])=>`<button class="btn sm ${SO_XEP===k?"pri":"ghost"}" data-soxep="${k}" aria-pressed="${SO_XEP===k}">${v}</button>`).join("")}</div></div><button class="btn pri chicotai" data-act="xuat" style="align-self:flex-end">${ic("doc",20)}Xuất Excel (.xlsx) bảng đang xem</button></div>${SO_TIM?`<p class="sub" style="margin:0">Đang lọc theo “${esc(SO_TIM)}”: ${ky.length} dòng. <a href="#" data-act="soxoatim">Bỏ lọc</a></p>`:""}
  <div class="grid g4"><div class="card kpi"><div class="top"><span class="chip">${ic("coin",30)}</span></div><div class="l">Doanh thu kỳ</div><div class="v">${gon(sum(ban))}</div><div class="s">${ban.length} dòng sổ</div></div>
  <div class="card kpi"><div class="top"><span class="chip">${ic("box",30)}</span></div><div class="l">Chi phí kỳ</div><div class="v">${gon(sum(nhap))}</div><div class="s">${nhap.length} khoản</div></div>
  <div class="card kpi"><div class="top"><span class="chip">${ic("bag",30)}</span></div><div class="l">Phí sàn</div><div class="v">${gon(ban.reduce((s,t)=>s+t.phi,0))}</div><div class="s">Sàn đã trừ</div></div>
  <div class="card kpi"><div class="top"><span class="chip">${ic("shield",30)}</span></div><div class="l">Thuế sàn đã nộp thay</div><div class="v">${gon(ban.reduce((s,t)=>s+t.thue,0))}</div><div class="s">Theo báo cáo sàn</div></div></div>
  <div class="tabs" role="tablist">${[["s1a","ledger","Sổ doanh thu (S1a-HKD)"],["cp","box","Sổ chi phí"],["dx","search","Chi tiết đối soát"],["th","cal","Tổng hợp theo tháng"]].map(([k,i,v])=>`<button role="tab" aria-selected="${TAB_SO===k}" data-tabso="${k}">${ic(i,22)}${v}</button>`).join("")}</div>`;
  const tbl=(head,rows,num)=>`<div class="card tblw" style="padding:0;max-height:460px;overflow:auto"><table><thead><tr>${head.map((x,i)=>`<th class="${num.includes(i)?"n":""}">${x}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((x,i)=>`<td class="${num.includes(i)?"n":""}">${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const nf=x=>Math.round(x).toLocaleString("vi-VN");
  if(TAB_SO==="s1a") h+=`<div class="card"><div class="row" style="justify-content:space-between;font-size:.86rem;align-items:flex-start"><div><b>HỘ, CÁ NHÂN KINH DOANH:</b> ${esc(S.cfg.ten||"......")}<br><b>Địa chỉ:</b> ${esc(S.cfg.dia_chi||"......")}<br><b>Mã số thuế:</b> ${esc(S.cfg.mst||"......")}</div><div style="text-align:right"><b>Mẫu số S1a-HKD</b><br><i>(Kèm theo Thông tư số 152/2025/TT-BTC)</i></div></div><div style="text-align:center;margin-top:10px"><b style="font-size:1.08rem">SỔ DOANH THU BÁN HÀNG HÓA, DỊCH VỤ</b><br>Kỳ kê khai: ${ten} năm ${nam}</div></div>`
     +tbl(["Ngày tháng (A)","Thời gian","Diễn giải (B)","Số tiền (1)"],ban.map(t=>[vn(t.ngay),gioTx(t)||"–",esc(hienND(t)),nf(t.so_tien)]),[3])+`<b>Tổng cộng: ${tien(sum(ban))}</b><p class="sub" style="font-size:.8rem">Bố cục theo mô tả mẫu S1a-HKD từ nguồn thứ cấp, cần đối chiếu bản công báo. Dòng số âm là hoàn tiền, trả hàng (giảm trừ doanh thu).</p>`;
  if(TAB_SO==="cp") h+=tbl(["Ngày tháng","Thời gian","Diễn giải","Số tiền"],nhap.map(t=>[vn(t.ngay),gioTx(t)||"–",esc(hienND(t)),nf(t.so_tien)]),[3])+`<b>Tổng cộng: ${tien(sum(nhap))}</b>`;
  if(TAB_SO==="dx") h+=tbl(["Mã","Ngày","Thời gian","Diễn giải","Doanh thu","Nguồn","Phí sàn","Thuế sàn","Thực nhận"],ban.map(t=>["GD"+String(t.id).padStart(5,"0"),vn(t.ngay),gioTx(t)||"–",esc(hienND(t)),nf(t.so_tien),NGUON[t.nguon],nf(t.phi),nf(t.thue),nf(t.so_tien-t.phi-t.thue)]),[4,6,7,8]);
  if(TAB_SO==="th") h+=tbl(["Kỳ","Doanh thu","Qua sàn","Phí sàn","Thuế sàn","Chi phí","Lãi gộp"],theoThang(ky).map(r=>[r.k,nf(r.dt),nf(r.san),nf(r.phi),nf(r.thue),nf(r.cp),nf(r.lai)]),[1,2,3,4,5,6]);
  return h+foot;
}
let LOC="";
function pGiaoDich(){
  const ds=S.tx.filter(t=>t.tt!=="bo_qua"&&(!LOC||bodau(hienND(t)+" "+t.mo_ta).includes(bodau(LOC)))).sort((a,b)=>b.ngay.localeCompare(a.ngay)||b.id-a.id);
  return `<div><div class="ph"><span class="chip">${ic("receipt",30)}</span><h1>Tất cả giao dịch</h1></div><p class="sub">${ds.length} giao dịch · tổng ${tien(ds.reduce((s,t)=>s+t.so_tien,0))}</p></div>
  <div style="max-width:360px"><label for="loc">Tìm theo diễn giải</label><input id="loc" type="text" value="${esc(LOC)}" placeholder="vd: váy, SP001, Hoa"></div>
  <div class="card tblw" style="padding:0;max-height:560px;overflow:auto"><table><thead><tr><th>Mã</th><th>Ngày</th><th>Giờ</th><th class="n">Số tiền</th><th>Loại</th><th>Trạng thái</th><th>Nguồn</th><th>Diễn giải</th></tr></thead><tbody>
  ${ds.slice(0,400).map(t=>`<tr><td>GD${String(t.id).padStart(5,"0")}</td><td>${vn(t.ngay)}</td><td>${gioTx(t)||"–"}</td><td class="n">${Math.round(t.so_tien).toLocaleString("vi-VN")}</td><td>${loaiPill(t)}</td><td>${ttPill(t)}</td><td>${NGUON[t.nguon]||t.nguon}</td><td title="${esc(t.goc||t.mo_ta)}">${esc(hienND(t))}</td></tr>`).join("")}</tbody></table></div>`+foot;
}
function pNhac(){
  return `<div><div class="ph"><span class="chip">${ic("bell",30)}</span><h1>Nhắc việc</h1></div><p class="sub">Hạn tạo sẵn lấy từ nguồn thứ cấp, hãy đối chiếu với thông báo của cơ quan thuế.</p></div>
  <div class="card"><div class="grid" style="grid-template-columns:minmax(0,4fr) minmax(0,1.5fr) auto;align-items:end"><div><label for="nd">Việc cần làm</label><input id="nd" type="text" placeholder="vd: Đối chiếu sao kê tháng 11"></div><div><label for="han">Hạn</label><input id="han" type="date" value="${iso(new Date(HOM_NAY.getTime()+30*864e5))}"></div><button class="btn pri" data-act="themnhac">${ic("plus",20)}Thêm</button></div></div>
  ${S.nhac.map(n=>{ const con=Math.round((pIso(n.han)-HOM_NAY)/864e5);
    return `<div class="card row" style="justify-content:space-between"><label style="color:var(--fg);display:flex;gap:10px;align-items:center;margin:0;font-size:.95rem"><input type="checkbox" data-nhac="${n.id}" ${n.xong?"checked":""}> ${esc(n.nd)}</label>
    <span>${n.xong?pill("Đã xong","p-ok"):con<0?pill(`Quá hạn ${-con} ngày`,"p-bad"):con<=7?pill(`Còn ${con} ngày`,"p-warn"):pill("Hạn "+vn(n.han),"p-info")} <button class="btn sm" data-xoanhac="${n.id}" aria-label="Xóa">${ic("trash",20)}</button></span></div>`; }).join("")}`+foot;
}
const TU_BO = new Set("là và của có không phải thì cho tôi bao nhiêu gì được khi nào".split(" "));
const tachTu = s => new Set((s.toLowerCase().match(/[\p{L}\p{N}_]+/gu)||[]).filter(t=>t.length>1&&!TU_BO.has(t)));
function doanLuat(){ const out=[]; HT.legal.forEach(f=>f.text.split(/\n\s*\n/).forEach(d=>{ if(d.trim().length>30) out.push([f.ten,d.trim()]); })); return out; }
const NGUON_LV="https://luatvietnam.vn/thue-phi-le-phi/ho-ca-nhan-kinh-doanh-online-bi-khau-tru-thue-bao-nhieu-565-102490-article.html", NGUON_VE="https://vneconomy.vn/san-da-nop-thue-thay-ho-kinh-doanh-online-co-can-ke-khai-va-phat-hanh-hoa-don.htm";
const FAQ=[
 {q:"Bán trên sàn có bị trừ thuế không?",k:"san tru thue khau tru nop thay shopee tiktok lazada",a:`Có. Từ 01/7/2025, sàn thương mại điện tử và nền tảng số có chức năng thanh toán sẽ khấu trừ và nộp thay thuế GTGT, TNCN cho hộ, cá nhân bán hàng trên sàn (Nghị định 117/2025/NĐ-CP).`,n:[["LuatVietnam",NGUON_LV]]},
 {q:"Sàn khấu trừ bao nhiêu phần trăm?",k:"bao nhieu phan tram ty le muc thue san khau tru",a:`Với cá nhân cư trú, tính trên doanh thu từng giao dịch: hàng hóa 1% GTGT và 0,5% TNCN; dịch vụ 5% và 2%; vận tải, dịch vụ gắn với hàng hóa 3% và 1,5%. Nếu sàn không xác định được là hàng hóa hay dịch vụ thì áp mức cao nhất.`,n:[["LuatVietnam",NGUON_LV]]},
 {q:"Sàn đã trừ thuế rồi, tôi còn phải khai không?",k:"con phai khai ke khai lai hoa don san da tru",a:`Theo ý kiến chuyên gia thuế tại hội thảo (VnEconomy, 27/8/2025): không phải kê khai lại khoản thuế sàn đã khấu trừ; hóa đơn do sàn phát hành thay, người bán không phát hành trùng. Khoản bán ngoài sàn (Facebook, Zalo, tiền mặt) không có ai khấu trừ thay, nên vẫn là phần người bán tự lo; hãy hỏi cơ quan thuế cách khai cụ thể.`,n:[["VnEconomy",NGUON_VE],["LuatVietnam",NGUON_LV]]},
 {q:"Doanh thu bao nhiêu thì phải nộp thuế?",k:"nguong doanh thu nop thue 1 ty 500 trieu mien thue nghi dinh 141",a:`Từ năm 2026, hộ và cá nhân kinh doanh có doanh thu năm từ <b>1 tỷ đồng trở xuống</b> không phải nộp thuế GTGT, TNCN (Nghị định 141/2026/NĐ-CP nâng ngưỡng từ 500 triệu lên 1 tỷ). Hộ dưới ngưỡng ghi sổ mẫu S1a-HKD; trên 1 tỷ phải dùng hóa đơn điện tử. Sổ Sách AI đặt ngưỡng mặc định 1 tỷ và cảnh báo trước khi chạm mốc.`,n:[["PLO","https://plo.vn/chinh-thuc-nang-nguong-doanh-thu-chiu-thue-voi-ca-nhan-ho-kinh-doanh-len-1-ti-dongnam-post906478.html"],["MISA AMIS","https://amis.misa.vn/269759/nghi-dinh-141-2026-nd-cp/"]]},
 {q:"Sổ Sách AI xử lý thuế sàn thế nào?",k:"so sach ai xu ly thue san doi soat tien san ve",a:`Thuế sàn khấu trừ được ghi ở cột riêng trong sổ và bảng đối soát. Tiền sàn chuyển về ngân hàng được nhận diện và không cộng lại vào doanh thu. Khi báo cáo sàn không có cột thuế, bản demo ước 1,5% (mức hàng hóa).`,n:[]}];
function faqHtml(f,mo){ return `<details class="faq" ${mo?"open":""}><summary>${esc(f.q)}</summary><p>${f.a}</p>${f.n.length?`<p class="sub" style="font-size:.8rem">Nguồn: ${f.n.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join(", ")}. Đây là tóm tắt từ nguồn thứ cấp, cần đối chiếu văn bản gốc.</p>`:""}</details>`; }
let CAU="";
function pHoiDap(){
  const doan=doanLuat();
  let h=`<div><div class="ph"><span class="chip">${ic("law",30)}</span><h1>Hỏi đáp quy định</h1></div><p class="sub">Trả lời chỉ dựa trên văn bản quản trị viên đã nạp, kèm đoạn gốc để bạn tự kiểm tra.</p></div>
  <div class="grid g2"><div class="card kpi"><div class="top"><span class="chip">${ic("doc",30)}</span></div><div class="l">Văn bản đã nạp</div><div class="v">${HT.legal.length}</div></div><div class="card kpi"><div class="top"><span class="chip">${ic("search",30)}</span></div><div class="l">Số đoạn tra cứu</div><div class="v">${doan.length}</div></div></div>`;
  if(!doan.length) h+=`<div class="alert a-warn">${ic("doc",26)}<span>Chưa có văn bản gốc để tra cứu nguyên văn. Phần câu hỏi thường gặp bên dưới dùng tóm tắt có nguồn. Quản trị viên cần nạp văn bản GỐC (từ vanban.chinhphu.vn, congbao.chinhphu.vn) ở trang Quản trị › Văn bản pháp lý. Đăng xuất rồi vào bằng mật khẩu <b>admin</b> để thử.</span></div>`;
  h+=`<div class="row"><div style="flex:1;min-width:220px"><label for="cau">Câu hỏi về quy định</label><input id="cau" type="text" value="${esc(CAU)}" placeholder="Doanh thu bao nhiêu thì phải nộp thuế?"></div><button class="btn pri" data-act="hoi" style="align-self:flex-end">Hỏi</button></div>`;
  let faqHit=null; if(CAU){ const qb=new Set(bodau(CAU).split(/[^a-z0-9]+/).filter(w=>w.length>1)); let best=0; FAQ.forEach(f=>{ const n=f.k.split(" ").filter(w=>qb.has(w)).length; if(n>best&&n>=2){best=n;faqHit=f;} }); }
  if(faqHit) h+=`<div class="card"><p class="sub" style="margin-top:0">Câu trả lời có sẵn (tóm tắt có nguồn):</p>${faqHtml(faqHit,true)}</div>`;
  h+=`<div class="card"><h3>${ic("law",24)}Câu hỏi thường gặp về thuế sàn</h3>${FAQ.filter(f=>f!==faqHit).map(f=>faqHtml(f,false)).join("")}</div>`;
  if(CAU){ const q=tachTu(CAU); const kq=doan.map(([t,d])=>{let n=0;const w=tachTu(d);q.forEach(x=>{if(w.has(x))n++;});return [n,t,d];}).filter(x=>x[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,4);
    h+=`<div class="card">${!doan.length?"Chưa có văn bản để tra cứu.":!kq.length?"Không tìm thấy đoạn nào liên quan trong các văn bản đã nạp.":`<p class="sub">(Bản demo không gọi AI) Các đoạn liên quan nhất:</p>`+kq.map(([n,t,d])=>`<details style="margin:6px 0"><summary>${esc(t)}</summary><p style="white-space:pre-wrap">${esc(d)}</p></details>`).join("")}</div>`; }
  return h+foot;
}
function avatarHtml(){ const ten=(S&&S.cfg&&S.cfg.ten)||(ME&&ME.ten_ho)||"?"; return S&&S.cfg&&S.cfg.anh?`<img src="${S.cfg.anh}" alt="Ảnh doanh nghiệp">`:`<b>${esc(ten.trim().split(/\s+/).slice(-2).map(w=>w[0]||"").join("").toUpperCase()||"?")}</b>`; }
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
const MO_CD=new Set(["ho-so"]);
document.addEventListener("toggle",e=>{ const d=e.target; if(d&&d.classList&&d.classList.contains("acc")) d.open?MO_CD.add(d.dataset.k):MO_CD.delete(d.dataset.k); },true);
function muc(k,icn,ten,tom,body){ return `<details class="card acc" data-k="${k}" ${MO_CD.has(k)?"open":""}><summary><span class="chip">${ic(icn,26)}</span><span class="acct"><b>${ten}</b><small>${tom}</small></span><span class="accv" aria-hidden="true"></span></summary><div class="accb">${body}</div></details>`; }
const ruot=html=>html.replace(/^<div class="card"><h3>[\s\S]*?<\/h3>/,"").replace(/<\/div>\s*$/,"");
// Màn hình bắt buộc lần đầu (và khi điều khoản đổi phiên bản): đọc điều khoản, tick 3 xác nhận, chọn cách AI ghi sổ.
function pDongYDK(){ const che=S.cfg.ai_che_do||"tu_ghi", cu=S.cfg.dk;
  return `<div class="card dkbox dktrang"><div class="row" style="flex-wrap:nowrap;gap:12px;align-items:center"><span class="chip">${ic("shield",30)}</span><div><h1 style="margin:0;font-size:1.35rem">${cu?"Điều khoản đã cập nhật":"Trước khi bắt đầu"}</h1><p class="sub" style="margin:.2em 0 0">Đọc và xác nhận để dùng trợ lý AI ghi sổ.</p></div></div>
   <div class="dkcuon">${DK_HTML}</div>
   <div class="dkxn"><label class="chk"><input type="checkbox" id="dk1"><span>Tôi đã đọc và đồng ý <b>Điều khoản sử dụng</b> phiên bản ${DK_VER.split("-").reverse().join("/")}.</span></label>
   <label class="chk"><input type="checkbox" id="dk2"><span>Tôi hiểu <b>AI có thể sai</b>; tôi sẽ kiểm tra sổ và tự chịu trách nhiệm khi kê khai. Sổ Sách AI không tư vấn thuế.</span></label>
   <label class="chk"><input type="checkbox" id="dk3"><span>Tôi đồng ý nội dung tôi gửi được xử lý bằng <b>Google Gemini</b> và mỗi lượt gọi AI được <b>ghi nhật ký</b> (không lưu nội dung gốc).</span></label></div>
   <div class="fld" style="margin-top:12px"><label>Khi AI đọc xong một khoản tiền, bạn muốn:</label>${Object.entries(AI_CHE).map(([k,[t,mt]])=>`<label class="radio"><input type="radio" name="aiche" value="${k}" ${che===k?"checked":""}><span><b>${t}</b><small>${mt}</small></span></label>`).join("")}<p class="sub" style="font-size:.8rem">Đổi lại bất cứ lúc nào ở Cài đặt &gt; AI & điều khoản.</p></div>
   <div class="row" style="justify-content:space-between;margin-top:8px"><button class="btn ghost" data-act="logout">Không đồng ý, đăng xuất</button><button class="btn pri" data-act="dkdongy">${ic("check",20)}Đồng ý và bắt đầu</button></div></div>`; }
// Nhật ký AI: người bán xem lượt của mình (máy chủ + trình duyệt); quản trị viên xem toàn hệ thống.
let AI_NK={ds:null,nap:0,loi:""};
async function napNhatKyAI(veLai){ if(AI_NK.nap) return; AI_NK.nap=1; try{ AI_NK.ds=AUTH.nhatKyAI?await AUTH.nhatKyAI():null; AI_NK.loi=""; }catch(e){ AI_NK.ds=null; AI_NK.loi=e.message||String(e); } if(veLai) render(); }
const KQ_AI={ok:["Thành công","p-ok"],loi:["Lỗi, dùng bộ quy tắc","p-warn"],het_luot:["Hết lượt","p-mute"],chan:["Đã chặn","p-bad"],nghi_ngo:["Nghi tấn công","p-bad"]};
const CD_AI={tin_nhan:"Đọc tin nhắn",anh:"Đọc ảnh chứng từ",phan_loai:"Phân loại tiền vào",hoi_dap:"Hỏi đáp Bé Sổ"};
function aiRows(ds,coTK){ return ds.length?`<div class="tblw"><table><thead><tr><th>Thời gian</th>${coTK?"<th>Tài khoản</th>":""}<th>Chức năng</th><th>Mô hình</th><th class="n">Thời gian xử lý</th><th class="n">Số khoản</th><th class="n">Tin cậy TB</th><th>Kết quả</th><th>An toàn</th></tr></thead><tbody>${ds.map(r=>`<tr><td>${ngayGio(r.luc||r.ts)}</td>${coTK?`<td>${esc(r.tk||"Bản dùng thử")}</td>`:""}<td>${CD_AI[r.che_do]||esc(r.che_do||r.ham||"")}</td><td><small>${esc(r.model||"–")}</small></td><td class="n">${r.ms!=null?(r.ms/1000).toFixed(1).replace(".",",")+" s":"–"}</td><td class="n">${r.so_gd??"–"}</td><td class="n">${r.tin_cay_tb!=null?Math.round(r.tin_cay_tb*100)+"%":"–"}</td><td>${pill(...(KQ_AI[r.ket_qua]||[r.ket_qua,"p-mute"]))}</td><td>${(r.diem_injection||0)>0?`<span title="${esc((r.dau_hieu||[]).join("; "))}">${pill("Điểm "+r.diem_injection,(r.diem_injection>=2?"p-bad":"p-warn"))}</span>${r.trich?`<div class="sub" style="font-size:.74rem;max-width:240px">“${esc(r.trich)}”</div>`:""}`:"–"}</td></tr>`).join("")}</tbody></table></div>`:'<p class="sub">Chưa có lượt gọi AI nào.</p>'; }
function aiCaiDat(){ const che=S.cfg.ai_che_do||"tu_ghi"; if(!LA_DEMO&&AI_NK.ds==null&&!AI_NK.nap) setTimeout(()=>napNhatKyAI(true),0);
  const ds=(AI_NK.ds&&AI_NK.ds.length?AI_NK.ds:(S.ai_log||[])).slice(0,30);
  return `<div class="fld"><label>Khi AI đọc xong một khoản tiền</label>${Object.entries(AI_CHE).map(([k,[t,mt]])=>`<label class="radio"><input type="radio" name="aiche2" data-aiche="${k}" ${che===k?"checked":""}><span><b>${t}</b><small>${mt}</small></span></label>`).join("")}</div>
   <p class="sub" style="font-size:.85rem">Đã đồng ý điều khoản phiên bản <b>${esc(S.cfg.dk?S.cfg.dk.split("-").reverse().join("/"):"–")}</b>${S.cfg.dk_luc?` lúc ${ngayGio(S.cfg.dk_luc)}`:""}. <a href="#" data-act="dkxem">Xem lại điều khoản</a></p>
   <div class="subbox" style="margin-top:10px"><b>Nhật ký sử dụng AI của bạn</b><p class="sub" style="font-size:.84rem">Mỗi lần trợ lý gọi Gemini được ghi lại: lúc nào, làm gì, mô hình nào, kết quả và cảnh báo an toàn. Không lưu nội dung tin nhắn.${LA_DEMO?" Bản demo lưu nhật ký trong trình duyệt.":""}</p>${aiRows(ds,false)}</div>`; }
function pCaiDat(){
  const c=ME.cfg, bat=(MFA.ds||[]).some(f=>f.status==="verified");
  return `<div><div class="ph"><span class="chip">${ic("gear",30)}</span><h1>Cài đặt</h1></div><p class="sub">Bấm vào từng mục để mở hoặc thu gọn.</p></div><div class="accds">`+
   muc("ho-so","store","Hồ sơ doanh nghiệp",esc(S.cfg.ten||"Chưa đặt tên")+" · ảnh, tên hiển thị",`<div class="row" style="gap:14px;flex-wrap:nowrap;align-items:center;margin-bottom:10px"><span class="avlon">${avatarHtml()}</span><div><label class="btn sm" style="margin:0;cursor:pointer;display:inline-flex">${ic("cam",18)}Đổi ảnh<input type="file" id="anhdn" accept="image/*" hidden></label>${S.cfg.anh?` <button class="btn sm ghost" data-act="xoaanh">Xóa ảnh</button>`:""}<div class="sub" style="font-size:.76rem;margin-top:4px">Chọn ảnh xong bạn kéo, phóng to hoặc xoay để căn cho vừa khung. Ảnh hiện ở thanh bên thay cho logo và lưu cùng sổ.</div></div></div>
   <label for="ten">Tên doanh nghiệp / hộ kinh doanh</label><input id="ten" type="text" value="${esc(S.cfg.ten)}"><label for="c_dc">Địa chỉ kinh doanh</label><input id="c_dc" type="text" autocomplete="street-address" placeholder="Số nhà, đường, phường/xã, tỉnh/thành" value="${esc(S.cfg.dia_chi||"")}"><div class="grid g2" style="gap:10px"><div><label for="c_mst">Mã số thuế</label><input id="c_mst" type="text" inputmode="numeric" placeholder="10 hoặc 12 số" value="${esc(S.cfg.mst||"")}"></div><div><label for="c_dd">Người đại diện (ký sổ)</label><input id="c_dd" type="text" autocomplete="name" placeholder="Họ và tên" value="${esc(S.cfg.dai_dien||"")}"></div></div><p class="sub" style="font-size:.8rem;margin:4px 0 0">Ba mục này in ở đầu sổ S1a-HKD và chỗ ký khi xuất Excel.</p>
   <p class="sub" style="font-size:.84rem">Email đăng nhập: <b>${esc(ME.email)}</b></p><button class="btn pri" data-act="luucd">Lưu hồ sơ</button>`)+
   muc("nguong","trend","Ngưỡng doanh thu & mốc cảnh báo",`${gon(S.cfg.nguong)}/năm · mốc ${mocCB().map(m=>Math.round(m*100)).join("/")}%`,ruot(nguongCard()))+
   muc("loai","box","Loại doanh thu / chi phí riêng",loaiRieng().length?loaiRieng().map(r=>esc(r.ten)).join(", "):"Chưa có loại riêng",ruot(loaiRiengCard()))+
   muc("bao-mat","lock","Bảo mật 2 lớp & số điện thoại",(LA_DEMO?"Chỉ có trên bản chính":bat?"Đang bật":"Đang tắt")+(S.cfg.sdt?" · "+esc(S.cfg.sdt):""),ruot(baoMatCard()))+
   muc("giao-dien","eye","Giao diện","Sáng / tối · màu "+((MAU_CHU_DAO.find(m=>m[0]===GD.mau)||MAU_CHU_DAO[0])[1].toLowerCase())+" · cỡ chữ "+Math.round(GD.fs*100)+"%",`<div class="fld"><label>Chế độ màu</label><div class="seg">${[["auto","Theo máy"],["light","Sáng"],["dark","Tối"]].map(([k,t])=>`<button class="btn sm ${GD.theme===k?"pri":"ghost"}" data-gdtheme="${k}" aria-pressed="${GD.theme===k}">${t}</button>`).join("")}</div></div>
     <div class="fld" style="margin-top:12px"><label>Màu chủ đạo</label><div class="mauchon">${MAU_CHU_DAO.map(([k,t,c1,c2])=>`<button type="button" data-gdmau="${k}" aria-pressed="${(GD.mau||"xanh")===k}" title="${t}"><i style="background:linear-gradient(135deg,${c2} 0 50%,${c1} 50% 100%)"></i>${t}</button>`).join("")}</div><p class="sub" style="margin-top:6px">Màu nền và nút bấm đổi theo, dùng được cả ở chế độ sáng và tối. Lựa chọn lưu trên máy này.</p></div>
     <div class="fld" style="margin-top:12px"><label>Cỡ chữ toàn trang</label><div class="seg">${[[.9,"Nhỏ"],[1,"Vừa"],[1.12,"Lớn"],[1.25,"Rất lớn"],[1.4,"Cực lớn"]].map(([k,t])=>`<button class="btn sm ${GD.fs===k?"pri":"ghost"}" data-gdfs="${k}" aria-pressed="${GD.fs===k}" style="font-size:${k}em">${t}</button>`).join("")}</div>
     <p class="sub" style="margin-top:8px">Hoặc bấm <b>A−</b> / <b>A+</b> để chỉnh từng bước: <button class="btn sm ghost" data-gdfs="-">A−</button> <button class="btn sm ghost" data-gdfs="+">A+</button></p></div>`)+
   muc("linh-vat","user","Linh vật",(GD.pet===false?"Đang tắt":esc((LINH_VAT.find(x=>x[0]===LV())||[])[1]||"")),`<div class="fld" style="margin-bottom:12px"><label>Hiện linh vật ở góc màn hình</label><div class="seg">${[[true,"Bật"],[false,"Tắt"]].map(([k,t])=>`<button class="btn sm ${(GD.pet!==false)===k?"pri":"ghost"}" data-gdpet="${k}" aria-pressed="${(GD.pet!==false)===k}">${t}</button>`).join("")}</div><p class="sub" style="font-size:.8rem;margin-top:6px">Tắt thì Bé Sổ không hiện ở góc màn hình nữa. Bạn vẫn hỏi Bé Sổ được ở trang Trợ lý ghi sổ.</p></div><p class="sub" style="margin:0 0 10px">Chọn bạn đồng hành ở góc màn hình. Tên trợ lý vẫn là Bé Sổ.</p><div class="lvds">${LINH_VAT.map(([k,t,m])=>`<button class="lvchon" data-lv="${k}" aria-pressed="${LV()===k}"><img src="assets/${k}/vaytay.webp" alt="" loading="lazy"><b>${esc(t)}</b><small>${esc(m)}</small>${LV()===k?`<span class="pill p-ok">Đang dùng</span>`:""}</button>`).join("")}</div><p class="sub" style="font-size:.8rem;margin-top:10px">Lựa chọn được lưu cùng tài khoản. Nhóm sẽ bổ sung thêm linh vật.</p>`)+
   muc("ai","spark","AI & điều khoản",esc(AI_CHE[S.cfg.ai_che_do||"tu_ghi"][0])+" · nhật ký "+((S.ai_log||[]).length)+" lượt",aiCaiDat())+
   muc("mat-khau","shield","Đổi mật khẩu","Mật khẩu ít nhất 8 ký tự, có chữ và số",`<div class="grid g4" style="align-items:end"><div class="fld"><label for="mk_cu">Mật khẩu hiện tại</label><input id="mk_cu" type="password" autocomplete="current-password"></div><div class="fld"><label for="mk_moi">Mật khẩu mới</label><input id="mk_moi" type="password" autocomplete="new-password"></div><div class="fld"><label for="mk_moi2">Nhập lại</label><input id="mk_moi2" type="password" autocomplete="new-password"></div><button class="btn" data-act="doimk">${ic("lock",20)}Đổi mật khẩu</button></div>`)+
   muc("quan-tri","gear","Cấu hình do quản trị viên đặt",`${NGANH[c.nganh]||c.nganh} · thuế sàn ${(THUE_SAN*100).toFixed(1).replace(".",",")}%`,`<div class="grid g2" style="gap:10px">${[["Ngành nghề",NGANH[c.nganh]||c.nganh],["Thuế sàn khấu trừ (ước tính)",(THUE_SAN*100).toFixed(1).replace(".",",")+"%"],["Ngưỡng doanh thu năm",gon(c.nguong)],["Cảnh báo sớm từ",Math.round(c.canh_bao*100)+"% ngưỡng"],["Tự ghi sổ khi chắc từ",Math.round(c.tu_ghi*100)+"%"],["Nguồn được kết nối",c.nguon?c.nguon.length+" nguồn":"Tất cả"]].map(([l,v])=>`<div class="mini"><div class="l">${l}</div><b>${esc(v)}</b></div>`).join("")}</div>
   <p class="sub" style="font-size:.8rem;margin-bottom:0">Thấy chưa đúng với hộ của bạn (ví dụ bạn bán dịch vụ, không bán hàng hóa)? Báo quản trị viên để chỉnh.</p>`)+
   muc("du-lieu","cloud","Dữ liệu: mẫu, sao lưu, xóa","Nạp dữ liệu mẫu, tải file sao lưu, bắt đầu lại",`<div class="subgrid"><div class="subbox"><b>Dữ liệu mẫu và dữ liệu của bạn</b><p class="sub" style="font-size:.88rem">Nạp shop thời trang giả lập, hoặc nhập sổ của chính bạn từ file Excel (.xlsx), CSV hay file sao lưu (.json). Dữ liệu được <b>thêm vào</b> sổ, không xóa dữ liệu cũ; dòng đã có sẽ bỏ qua.</p><div class="row"><button class="btn" data-act="mau">Nạp dữ liệu mẫu</button><label class="btn pri" style="margin:0;cursor:pointer">${ic("plus",20)}Nhập dữ liệu của tôi<input type="file" id="nhapso" accept=".xlsx,.csv,.json,.txt,text/csv,application/json,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" hidden></label></div><p class="sub" style="font-size:.8rem;margin-top:6px">Cột cần có: <b>Ngày</b>, <b>Số tiền</b> (hoặc Thu/Chi), <b>Nội dung</b>; nên có <b>Loại</b> (Bán hàng/Chi phí/Cá nhân) và <b>Nguồn</b> (Tiền mặt, Ngân hàng, Shopee, TikTok Shop…). <a href="#" data-act="maunhap">Tải file mẫu</a></p></div>
  <div class="subbox"><b>Sao lưu và khôi phục</b><p class="sub" style="font-size:.88rem">${LA_DEMO?"Bản demo lưu sổ theo tài khoản nhưng vẫn nằm trong trình duyệt này. Tải file sao lưu để mang sang máy khác.":"Sổ đã lưu trên máy chủ theo tài khoản. File sao lưu để bạn tự giữ một bản."}</p><div class="row"><button class="btn pri chicotai" data-act="saoluu">${ic("cloud",20)}Tải file sao lưu</button><label class="btn" style="margin:0;cursor:pointer">${ic("plus",20)}Khôi phục từ file<input type="file" id="khoiphuc" accept=".json,application/json" hidden></label></div></div>
  <div class="subbox"><b>Xóa dữ liệu sổ</b><p class="sub" style="font-size:.88rem">Xóa toàn bộ giao dịch của tài khoản này và bắt đầu lại. Tài khoản vẫn giữ.</p><button class="btn" data-act="reset" id="btnreset">Xóa và bắt đầu lại</button></div></div>`)+`</div>`+foot;
}
// ===== Quản trị =====
function pQuanTri(){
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
   ${gan.length?`<div class="tblw" style="margin-top:10px"><table><thead><tr><th>Hộ kinh doanh</th><th class="n">Doanh thu năm</th><th class="n">Ngưỡng</th><th class="n">% ngưỡng</th><th></th></tr></thead><tbody>${gan.map(({a,t})=>`<tr><td><b>${esc(a.ten_ho||a.email)}</b><div class="sub" style="font-size:.78rem">${esc(a.email)}</div></td><td class="n">${gon(t.dt)}</td><td class="n">${gon(a.cfg.nguong)}</td><td class="n">${pill(pct(t.tl),t.tl>=1?"p-bad":"p-warn")}</td><td><button class="btn sm" data-tksel="${a.id}" data-di="1">Xem</button></td></tr>`).join("")}</tbody></table></div>`:'<p class="sub" style="margin:.5em 0 0">Chưa có hộ nào vượt mức cảnh báo sớm đã đặt.</p>'}</div>
  <div class="grid g2"><div class="card"><h3>Trạng thái giao dịch</h3>${tts.map(([k,v])=>`<div style="margin:8px 0"><div class="row" style="justify-content:space-between;font-size:.86rem"><span>${k}</span><b>${v}</b></div><div class="hbar"><div style="width:${v/mx2*100}%;background:var(--c1)"></div></div></div>`).join("")}</div>
  <div class="card"><h3>Phân bố độ tin cậy khi đọc</h3>${bins.map(([k,v])=>`<div style="margin:8px 0"><div class="row" style="justify-content:space-between;font-size:.86rem"><span>${k}</span><b>${v}</b></div><div class="hbar"><div style="width:${v/mx*100}%;background:var(--c4)"></div></div></div>`).join("")}<p class="sub" style="font-size:.8rem">Ngưỡng tự ghi mặc định 80%, chỉnh riêng từng hộ ở trang Tài khoản.</p></div></div>
  <div class="card"><h3>Hoạt động gần đây</h3>${logTbl(LG.slice(0,8))}</div>`+foot;
}
const VT={nguoi_ban:"Người bán",quan_tri:"Quản trị",khach:"Khách"};
const logTbl=ls=>ls.length?`<div class="tblw"><table><thead><tr><th>Thời gian</th><th>Tài khoản</th><th>Hành động</th><th>Chi tiết</th></tr></thead><tbody>${ls.map(l=>`<tr><td>${esc(l.t)}</td><td>${VT[l.vt]||l.vt}${l.ai?`<div class="sub" style="font-size:.76rem">${esc(l.ai)}</div>`:""}</td><td>${esc(l.hd)}</td><td style="font-size:.8rem;color:var(--muted)">${esc(l.ct)}</td></tr>`).join("")}</tbody></table></div>`:'<p class="sub">Chưa có hoạt động.</p>';
function pVanBan(){
  return `<div><div class="ph"><span class="chip">${ic("doc",30)}</span><h1>Văn bản pháp lý</h1></div><p class="sub">Nguồn duy nhất trang Hỏi đáp được phép dựa vào.</p></div>
  <div class="alert a-warn"><b>Nguyên tắc nạp:</b> chỉ dùng văn bản GỐC từ vanban.chinhphu.vn, congbao.chinhphu.vn hoặc cổng Bộ Tài chính. Không dùng bản tóm tắt của báo hay của AI.</div>
  <div class="card"><label for="fl">Chọn file .txt hoặc .md (bản demo chưa đọc PDF)</label><input id="fl" type="file" accept=".txt,.md" multiple></div>
  ${HT.legal.length?HT.legal.map((f,i)=>`<div class="card row" style="justify-content:space-between"><span class="row" style="flex-wrap:nowrap">${ic("doc",28)}<span><b>${esc(f.ten)}</b> · ${f.text.split(/\n\s*\n/).filter(d=>d.trim().length>30).length} đoạn</span></span><button class="btn sm" data-xoavb="${i}">Xóa</button></div>`).join(""):'<p class="sub">Chưa có văn bản nào.</p>'}`+foot;
}
function pQuyTac(){
  return `<div><div class="ph"><span class="chip">${ic("sliders",30)}</span><h1>Quy tắc phân loại</h1></div><p class="sub">Từ khóa cho bộ đọc không dùng AI. Thứ tự xét: Cá nhân → Nhập hàng → Bán hàng.</p></div>
  <div class="card" style="display:flex;flex-direction:column;gap:10px">${["ban_hang","nhap_hang","ca_nhan"].map(l=>`<div><label for="tk_${l}">${LOAI[l]}</label><textarea id="tk_${l}" rows="2">${esc(HT.tk[l].join(", "))}</textarea></div>`).join("")}<div><button class="btn pri" data-act="luutk">Lưu từ khóa</button> <button class="btn" data-act="mdtk">Khôi phục mặc định</button></div></div>
  <div class="card"><label for="thu">Thử bộ đọc</label><textarea id="thu" rows="3">bán 3 áo 450k\nmẹ gửi 1tr\nphí ship 35k</textarea><div id="kqthu" style="margin-top:8px"></div></div>
  <div class="card tblw" style="padding:0"><table><thead><tr><th>Tham số</th><th>Giá trị</th><th>Ghi chú</th></tr></thead><tbody>
  <tr><td>Ngưỡng doanh thu năm mặc định</td><td>1 tỷ</td><td>Đặt riêng từng hộ ở trang Tài khoản</td></tr><tr><td>Mức cảnh báo sớm mặc định</td><td>80%</td><td>So với ngưỡng, đặt riêng từng hộ</td></tr>
  <tr><td>Ngưỡng tự ghi sổ mặc định</td><td>80%</td><td>Thấp hơn thì vào hàng chờ duyệt</td></tr><tr><td>Số ngày khớp trùng</td><td>1</td><td>Hai khoản cùng tiền lệch tối đa 1 ngày</td></tr></tbody></table></div>`+foot;
}
function pNhatKyAI(){
  if(!LA_DEMO&&AI_NK.ds==null&&!AI_NK.nap) setTimeout(()=>napNhatKyAI(true),0);
  const tuMay=AI_NK.ds!=null&&!LA_DEMO;
  const ds=tuMay?AI_NK.ds.map(r=>({...r,tk:(ADM.ds.find(a=>a.id===r.user_id)||{}).email||(r.user_id?"(đã xóa)":"Bản dùng thử")}))
    :ADM.ds.flatMap(a=>((ADM.so[a.id]&&ADM.so[a.id].ai_log)||[]).map(l=>({...l,tk:a.email}))).sort((x,y)=>(y.ts||0)-(x.ts||0));
  const n=ds.length, ok=ds.filter(r=>r.ket_qua==="ok").length, loi=ds.filter(r=>r.ket_qua==="loi").length, xau=ds.filter(r=>["chan","nghi_ngo"].includes(r.ket_qua)).length;
  const tc=ds.filter(r=>r.tin_cay_tb!=null), tcTB=tc.length?tc.reduce((a,r)=>a+(+r.tin_cay_tb),0)/tc.length:0, msA=ds.filter(r=>r.ms), msTB=msA.length?msA.reduce((a,r)=>a+r.ms,0)/msA.length:0;
  const cd=Object.keys(CD_AI).map(k=>[CD_AI[k],ds.filter(r=>r.che_do===k).length]), mx=Math.max(1,...cd.map(x=>x[1]));
  const md={}; ds.forEach(r=>{ if(r.model) md[r.model]=(md[r.model]||0)+1; });
  return `<div><div class="ph"><span class="chip">${ic("spark",30)}</span><h1>Nhật ký sử dụng AI</h1></div><p class="sub">Mỗi lượt gọi mô hình ngôn ngữ (Google Gemini) qua máy chủ: ai gọi, chức năng, mô hình, thời gian, độ tin cậy, kết quả và cảnh báo prompt injection. Không lưu nội dung tin nhắn.</p></div>
  <div class="row" style="justify-content:space-between"><span class="sub" style="font-size:.84rem">${tuMay?`Nguồn: bảng <b>ai_nhat_ky</b> trên máy chủ (500 lượt gần nhất).`:LA_DEMO?`Chế độ demo: gộp nhật ký trong trình duyệt của các tài khoản demo trên máy này.`:`Chưa đọc được bảng ai_nhat_ky${AI_NK.loi?" ("+esc(AI_NK.loi)+")":""}; đang gộp nhật ký phía trình duyệt.`}</span>${LA_DEMO?"":`<button class="btn sm" data-act="ainap">Tải lại</button>`}</div>
  <div class="grid g4">${kpiCard("spark","Lượt gọi AI",`${n}`,`${ok} thành công · ${loi} lỗi (quay về bộ quy tắc)`,null)}
   <div class="card kpi"><div class="row" style="flex-wrap:nowrap;justify-content:space-between"><div><div class="l">Độ tin cậy trung bình</div><div class="s">${tc.length} lượt có số khoản</div></div>${ring(tcTB*100,"var(--c1)",84)}</div></div>
   ${kpiCard("clock","Thời gian xử lý TB",(msTB/1000).toFixed(1).replace(".",",")+" giây",Object.entries(md).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([k,v])=>esc(k)+": "+v).join(" · ")||"–",null)}
   <div class="card kpi"><div class="top"><span class="chip">${ic("shield",30)}</span></div><div class="l">Nghi prompt injection</div><div class="v">${xau}</div><div class="s">bị chặn hoặc chuyển duyệt tay</div></div></div>
  <div class="grid g2"><div class="card"><h3>Theo chức năng</h3>${cd.map(([k,v])=>`<div style="margin:8px 0"><div class="row" style="justify-content:space-between;font-size:.86rem"><span>${k}</span><b>${v}</b></div><div class="hbar"><div style="width:${v/mx*100}%;background:var(--c1)"></div></div></div>`).join("")}</div>
   <div class="card"><h3>Biện pháp an toàn đang bật</h3><ul class="sub" style="font-size:.86rem;padding-left:1.1em;margin:.3em 0 0"><li>Lọc ký tự ẩn, gỡ thẻ giả, giới hạn độ dài đầu vào</li><li>Đóng khung dữ liệu người dùng bằng thẻ mã ngẫu nhiên mỗi lượt</li><li>System prompt cố định ở máy chủ, có quy tắc an toàn ưu tiên cao nhất</li><li>Nhận diện mẫu tấn công (Việt có/không dấu, Anh): chặn hoặc bắt duyệt tay</li><li>Đầu ra JSON theo schema, kiểm giá trị, số tiền phải có trong tin; câu trả lời lộ hướng dẫn bị chặn, link lạ bị ẩn</li><li>Giới hạn lượt AI mỗi ngày theo tài khoản và theo IP</li></ul></div></div>
  <div class="card"><h3>Lượt gần đây</h3>${aiRows(ds.slice(0,200),true)}</div>`+foot; }
function pNhatKy(){ return `<div><div class="ph"><span class="chip">${ic("clip",30)}</span><h1>Nhật ký hoạt động</h1></div><p class="sub">Ai làm gì, lúc nào. Dùng để truy vết khi cần giải trình một con số.</p></div><div class="card">${logTbl(APP==="admin"?tatCaLog().slice(0,300):S.log)}</div>`+foot; }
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
  const tieuDe={"dang-nhap":qt?"Đăng nhập quản trị":"Đăng nhập","dang-ky":"Tạo tài khoản","xac-nhan":"Xác nhận email","quen":"Quên mật khẩu","dat-lai":"Đặt mật khẩu mới","2lop":"Bảo mật 2 lớp"}[m];
  let f="";
  if(m==="dang-nhap") f=`${oNhap("a_email","Email","email",`autocomplete="username" value="${em}" placeholder="ban@vidu.com"`)}${oNhap("a_mk","Mật khẩu","password",'autocomplete="current-password"')}
    <button class="btn pri wide" data-act="a_dangnhap">${ic(qt?"shield":"lock",20)}Đăng nhập</button>
    <div class="alinks"><a href="#" data-act="a_mode" data-m="quen">Quên mật khẩu?</a>${qt?"":`<a href="#" data-act="a_mode" data-m="dang-ky">Chưa có tài khoản? <b>Đăng ký</b></a>`}</div>
    ${qt&&LA_DEMO?`<p class="sub" style="font-size:.8rem;margin-top:10px">Tài khoản quản trị mẫu của bản demo: <b>admin@sosach.vn</b> / <b>Admin@2026</b>. Khi triển khai thật, quản trị viên được cấp quyền trong cơ sở dữ liệu.</p>`:""}`;
  if(m==="dang-ky") f=`${oNhap("a_ten","Tên hộ kinh doanh","text",'autocomplete="organization" placeholder="vd: Shop thời trang Lan"')}${oNhap("a_email","Email","email",`autocomplete="email" value="${em}" placeholder="ban@vidu.com"`)}
    <div class="grid g2" style="gap:10px">${oNhap("a_mk","Mật khẩu","password",'autocomplete="new-password"')}${oNhap("a_mk2","Nhập lại mật khẩu","password",'autocomplete="new-password"')}</div>
    <p class="sub" style="font-size:.78rem;margin:0">Ít nhất 8 ký tự, có cả chữ và số.</p>
    <label class="chk"><input type="checkbox" id="a_dongy"><span>Tôi đồng ý <a href="#" data-act="dkxem">Điều khoản sử dụng</a>: Sổ Sách AI hỗ trợ ghi sổ và cảnh báo, không phải tư vấn thuế, không nộp tờ khai thay; AI có thể sai.</span></label>
    <button class="btn pri wide" data-act="a_dangky">${ic("check",20)}Đăng ký và nhận mã xác nhận</button>
    <div class="alinks"><a href="#" data-act="a_mode" data-m="dang-nhap">Đã có tài khoản? <b>Đăng nhập</b></a></div>`;
  if(m==="xac-nhan") f=`<p class="sub">Mã gồm 6 chữ số đã gửi tới <b>${em}</b>. ${LA_DEMO?"Mã có hiệu lực 10 phút.":"Mã có hiệu lực trong thời gian máy chủ cấu hình."} Không thấy thư thì xem mục Thư rác.</p>
    ${oNhap("a_ma","Mã xác nhận","text",'inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" class="otp"')}
    <button class="btn pri wide" data-act="a_xacnhan">${ic("check",20)}Xác nhận</button>
    <div class="alinks"><a href="#" data-act="a_guilai" data-loai="dang_ky">Gửi lại mã</a><a href="#" data-act="a_mode" data-m="dang-nhap">Quay lại đăng nhập</a></div>`;
  if(m==="2lop") f=`<p class="sub">Tài khoản <b>${em}</b> đã bật bảo mật 2 lớp. Mở ứng dụng xác thực trên điện thoại và nhập mã 6 số đang hiện.</p>
    ${oNhap("a_ma","Mã xác thực","text",'inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" class="otp"')}
    <button class="btn pri wide" data-act="a_2lop">${ic("lock",20)}Xác nhận</button><div class="alinks"><a href="#" data-act="a_2lop_thoat">Đăng nhập tài khoản khác</a></div>`;
  if(m==="quen") f=`<p class="sub">Nhập email đã đăng ký. Nếu email có tài khoản, bạn sẽ nhận được mã 6 số để đặt lại mật khẩu.</p>${oNhap("a_email","Email","email",`autocomplete="email" value="${em}"`)}
    <button class="btn pri wide" data-act="a_quen">${ic("send",20)}Gửi mã đặt lại</button><div class="alinks"><a href="#" data-act="a_mode" data-m="dang-nhap">Quay lại đăng nhập</a></div>`;
  if(m==="dat-lai") f=`<p class="sub">Nhập mã đã gửi tới <b>${em}</b> và mật khẩu mới.</p>${oNhap("a_ma","Mã đặt lại","text",'inputmode="numeric" autocomplete="one-time-code" maxlength="6" class="otp"')}
    <div class="grid g2" style="gap:10px">${oNhap("a_mk","Mật khẩu mới","password",'autocomplete="new-password"')}${oNhap("a_mk2","Nhập lại","password",'autocomplete="new-password"')}</div>
    <button class="btn pri wide" data-act="a_datlai">${ic("lock",20)}Đặt lại mật khẩu</button>
    <div class="alinks"><a href="#" data-act="a_guilai" data-loai="quen">Gửi lại mã</a><a href="#" data-act="a_mode" data-m="dang-nhap">Quay lại đăng nhập</a></div>`;
  return `<div class="login"><div class="teamlogo"><div><img src="assets/logo-full.webp" alt="Logo đội FFAI"></div></div>
   <div class="hero"><h1>Sổ Sách AI ${qt?'<span class="demo-tag">Quản trị</span>':(LA_DEMO?'<span class="demo-tag">Bản dùng thử</span>':'')}</h1><p>${qt?"Trang dành riêng cho quản trị viên: quản lý tài khoản người dùng, cấu hình từng hộ kinh doanh, văn bản pháp lý và quy tắc phân loại.":"Trợ lý ghi sổ cho hộ kinh doanh và người bán online nhỏ. Gửi gì vào cũng được, trợ lý tự biến thành sổ sách."}</p></div>
   <div class="grid gauth"><div class="card authcard"><div class="row" style="margin-bottom:10px"><span class="chip">${ic(qt?"shield":m==="dang-ky"?"store":m==="xac-nhan"||m==="dat-lai"?"lock":"user",30)}</span><h3 style="margin:0">${tieuDe}</h3></div>${f}<div id="authmsg" role="alert" aria-live="polite"></div></div>
   <div>${hopThuHtml()}<div class="card"><p class="sub" style="font-size:.84rem;margin:0 0 8px">${LA_DEMO?"Đây là bản dùng thử, dữ liệu chỉ lưu trong trình duyệt."+(qt?" Tài khoản: admin@sosach.vn / Admin@2026":""):"Muốn xem thử trước khi đăng ký?"}</p><a href="${LA_DEMO?(qt?"admin.html":"./"):(qt?"admin-demo.html":"demo.html")}" class="btn" style="text-decoration:none">${ic("spark",20)}${LA_DEMO?"Về bản chạy thật":"Dùng thử không cần đăng ký"}</a></div></div></div>
   <div class="foot" style="text-align:center">Sản phẩm dự thi của đội FFAI. ${LA_DEMO?"Chế độ demo: tài khoản và dữ liệu lưu trong trình duyệt này.":"Tài khoản và dữ liệu lưu trên máy chủ."}</div></div>`;
}
function bao(msg,kieu="bad"){ const el=document.getElementById("authmsg"); if(el) el.innerHTML=msg?`<div class="alert a-${kieu}" style="margin-top:12px">${ic(kieu==="ok"?"check":"warn",22)}<span>${msg}</span></div>`:""; }
const giaTri=id=>(document.getElementById(id)||{}).value||"";
async function chay(btn,fn){ if(BAN) return; BAN=true; const cu=btn.innerHTML; btn.disabled=true; btn.innerHTML='<span class="spin"></span>Đang xử lý…';
  try{ await fn(); }catch(e){ bao(esc(e.message||String(e))); if(e.code==="chua_xac_nhan"){ AV.email=chuanEmail(giaTri("a_email")); try{ await AUTH.guiLai(AV.email,"dang_ky"); }catch(_){} AV.mode="xac-nhan"; render(); bao("Tài khoản chưa xác nhận. Mình đã gửi mã mới tới email của bạn.","warn"); } }
  finally{ BAN=false; if(btn.isConnected){ btn.disabled=false; btn.innerHTML=cu; } } }
async function vaoHeThong(me,loiChao){ ME=me; await napPhien(); log("Đăng nhập"); luu(); location.hash=APP==="admin"?"quan-tri":"tro-ly"; render(); if(loiChao) toast(loiChao); }
async function xuLyAuth(a,b){
  if(a.act==="a_mode"){ AV.email=chuanEmail(giaTri("a_email"))||AV.email; AV.mode=b.dataset.m; render(); return true; }
  if(a.act==="a_dangnhap"){ chay(b,async()=>{ const email=chuanEmail(giaTri("a_email")), mk=giaTri("a_mk"); AV.email=email;
      if(!emailHopLe(email)||!mk) throw new LoiTK("Nhập email và mật khẩu.");
      const me=await AUTH.dangNhap(email,mk); if(me&&me.can2lop){ AV.mode="2lop"; render(); bao("Nhập mã 6 số từ ứng dụng xác thực để hoàn tất đăng nhập.","ok"); return; } await vaoHeThong(me,"Chào "+(me.ten_ho||me.email)); }); return true; }
  if(a.act==="a_2lop"){ chay(b,async()=>{ const ma=giaTri("a_ma").trim(); if(!/^\d{6}$/.test(ma)) throw new LoiTK("Mã gồm 6 chữ số."); const me=await AUTH.xac2Lop(ma); await vaoHeThong(me,"Chào "+(me.ten_ho||me.email)); }); return true; }
  if(a.act==="a_2lop_thoat"){ (async()=>{ try{ await AUTH.dangXuat(); }catch(e){} AV.mode="dang-nhap"; render(); })(); return true; }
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
function apDungCfg(){ const c={...CFG_MD,...(ME&&ME.cfg||{})}; NGUONG_TU_GHI=c.tu_ghi; MUC_CANH_BAO=c.canh_bao; THUE_SAN=THUE_NGANH[c.nganh]??.015; if(S&&S.cfg){ S.cfg.nguong=S.cfg.nguong_rieng>=NGUONG_MIN?S.cfg.nguong_rieng:c.nguong; MUC_CANH_BAO=mocCB()[0]||c.canh_bao; } }
// Tải lại sổ từ máy chủ (khi thiết bị khác vừa lưu), không ghi đè.
async function taiLaiSo(tb,ms){ const s=await AUTH.taiSo(); if(!s) return; S=s; S.kn=S.kn||{}; S.dongbo=S.dongbo||[]; S.log=S.log||[]; S.cfg=S.cfg||{}; if(!S.cfg.ten) S.cfg.ten=ME.ten_ho||""; apDungCfg(); render(); if(tb) toast(tb,ms); }
async function xungDotSo(){ await taiLaiSo("Sổ vừa được sửa trên thiết bị khác. Mình đã tải bản mới nhất; thao tác vừa rồi chưa lưu, bạn làm lại giúp nhé.",7000); }
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="visible"&&APP==="user"&&ME&&S&&AUTH.kiemMoi) AUTH.kiemMoi().catch(()=>{}); });
async function napPhien(){ HT=await AUTH.taiHT()||moiHT(); HT.tk=HT.tk||JSON.parse(JSON.stringify(TK_MD)); HT.legal=HT.legal||[]; if(LA_DEMO&&!HT.legal.length) HT.legal=JSON.parse(JSON.stringify(LUAT_MD)); HT.log=HT.log||[];
  if(APP==="user"){ S=await AUTH.taiSo()||moi(); S.kn=S.kn||{}; S.dongbo=S.dongbo||[]; S.log=S.log||[]; S.cfg=S.cfg||{}; if(!S.cfg.ten) S.cfg.ten=ME.ten_ho||""; apDungCfg(); spTuDong(); }
  else { S=moi(); await napAdmin(); } }
// ===== Quản trị tài khoản =====
let ADM={ds:[],so:{}}, TK_SEL="", TK_LOC="", TK_TT="";
async function napAdmin(){ ADM.ds=await AUTH.dsTaiKhoan(); ADM.so={}; for(const a of ADM.ds) if(a.role==="nguoi_ban"){ try{ ADM.so[a.id]=await AUTH.soLieuCua(a.id); }catch(e){} } }
const pct=x=>(x*100).toFixed(1).replace(".",",")+"%";
function tomTatSo(s,cfg){ if(!s||!s.tx) return {n:0,dt:0,tl:0,cho:0,kn:0}; const nam=String(HOM_NAY.getFullYear());
  const dt=s.tx.filter(t=>t.tt==="da_ghi"&&t.loai==="ban_hang"&&t.ngay.startsWith(nam)).reduce((a,t)=>a+t.so_tien,0);
  return {n:s.tx.length,dt,tl:dt/((s.cfg&&s.cfg.nguong_rieng)||cfg.nguong||1),cho:s.tx.filter(t=>t.tt==="cho_duyet"||t.tt==="trung").length,kn:Object.values(s.kn||{}).filter(v=>v.on).length}; }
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
   ${loc.map(a=>{ const t=tomTatSo(ADM.so[a.id],a.cfg); return `<tr class="${TK_SEL===a.id?"sel":""}"><td><b>${esc(a.ten_ho||"(chưa đặt tên)")}</b><div class="sub" style="font-size:.78rem">${esc(a.email)}</div></td><td>${a.role==="quan_tri"?pill("Quản trị","p-vio"):pill("Người bán","p-info")}</td><td>${pill(TTK[a.trang_thai]||a.trang_thai,TTK_P[a.trang_thai]||"p-mute")}</td><td>${a.role==="quan_tri"?"":esc(NGANH[a.cfg.nganh]||"")}</td><td class="n">${a.role==="quan_tri"?"":gon(t.dt)}</td><td class="n">${a.role==="quan_tri"?"":pct(t.tl)}</td><td>${ngayGio(a.dang_nhap_cuoi)}</td><td><button class="btn sm ${TK_SEL===a.id?"pri":""}" data-tksel="${a.id}">Quản lý</button></td></tr>`; }).join("")||'<tr><td colspan="8" class="sub">Không có tài khoản phù hợp.</td></tr>'}</tbody></table></div></div>`;
  if(TK_SEL){ const a=ds.find(x=>x.id===TK_SEL); if(a) h+=tkChiTiet(a); }
  return h+foot; }
function tkChiTiet(a){ const c=a.cfg, t=tomTatSo(ADM.so[a.id],c), toi=a.id===ME.id, ng=[...NH,...SAN];
  return `<div class="card knbox" id="tkbox"><div class="row" style="justify-content:space-between"><div class="row" style="flex-wrap:nowrap"><span class="chip">${ic(a.role==="quan_tri"?"shield":"store",30)}</span><div><b>${esc(a.ten_ho||a.email)}</b><div class="sub" style="font-size:.82rem">${esc(a.email)} · tạo ${ngayGio(a.tao_luc)}${toi?" · tài khoản của bạn":""}</div></div></div><button class="btn sm" data-tksel="">Đóng</button></div>
   ${a.role==="nguoi_ban"?`<div class="grid g4" style="margin:14px 0">${[["Giao dịch",t.n],["Doanh thu năm",gon(t.dt)],["So với ngưỡng",pct(t.tl)],["Chờ duyệt / nguồn kết nối",t.cho+" / "+t.kn]].map(([l,v])=>`<div class="mini"><div class="l">${l}</div><b>${v}</b></div>`).join("")}</div>`:""}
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

function tabbar(pages,cur){ const chinh=APP==="admin"?["quan-tri","tai-khoan","nhat-ky-ai","nhat-ky"]:["tro-ly","tong-quan","cho-duyet","ket-noi"];
  const ten={"tong-quan":"Tổng quan","tro-ly":"Trợ lý","cho-duyet":"Duyệt","ket-noi":"Ngân hàng","quan-tri":"Bảng","tai-khoan":"Tài khoản","van-ban":"Văn bản","quy-tac":"Quy tắc","nhat-ky":"Nhật ký"};
  const khac=pages.filter(p=>!chinh.includes(p[0]));
  return `<nav class="tabbar" aria-label="Điều hướng chính">${chinh.map(k=>{ const p=pages.find(x=>x[0]===k); return `<a href="#${k}" ${k===cur?'aria-current="page"':""}>${ic(p[1],26)}<span>${ten[k]}</span>${k==="cho-duyet"&&cho().length?`<i class="cnt">${cho().length}</i>`:""}</a>`; }).join("")}
   <button data-act="menu" class="${khac.some(p=>p[0]===cur)?"on":""}" aria-label="Thêm mục">${ic("sliders",26)}<span>Thêm</span></button></nav>
   <div class="sheetbox" data-act="menu" role="dialog" aria-label="Các mục khác"><div class="sheetin">${khac.map(p=>`<a href="#${p[0]}" ${p[0]===cur?'aria-current="page"':""}>${ic(p[1],28)}<span>${p[2]}</span></a>`).join("")}<button class="sidebtn" data-act="doitheme" aria-label="Đổi giao diện sáng/tối">${ic(laToi()?"sun":"moon",20,"inl")}${laToi()?"Giao diện sáng":"Giao diện tối"}</button><button class="sidebtn" data-act="logout">${ic("out",20,"inl")}Đăng xuất</button></div></div>`; }
let LASTPAGE="";
const RENDER={"nhat-ky-ai":pNhatKyAI,"tong-quan":pTongQuan,"tro-ly":pTroLy,"cho-duyet":pChoDuyet,"so-sach":pSoSach,"giao-dich":pGiaoDich,"nhac-viec":pNhac,"ket-noi":pKetNoi,"hoi-dap":pHoiDap,"cai-dat":pCaiDat,"quan-tri":pQuanTri,"van-ban":pVanBan,"quy-tac":pQuyTac,"nhat-ky":pNhatKy,"tai-khoan":pTaiKhoan};

function render(){
  const root=document.getElementById("root");
  if(!ME){ root.innerHTML=`<div class="${LASTPAGE!=="login"?"anim":""}"><div class="wrap" style="max-width:none">${pAuth()}</div></div>`; LASTPAGE="login"; document.querySelectorAll(".login>*").forEach((el,i)=>el.style.setProperty("--i",i)); petRender(); return; }
  if(APP==="user"&&S&&S.cfg&&S.cfg.dk!==DK_VER){ root.innerHTML=`<div class="anim"><div class="wrap" style="max-width:760px">${pDongYDK()}</div></div>`; LASTPAGE="dk"; petRender(); return; }
  const pages=APP==="admin"?PAGES_ADMIN:PAGES_SELLER;
  let cur=location.hash.slice(1); if(!pages.some(p=>p[0]===cur)) cur=pages[0][0];
  const tq=tongQuan(1); let grp="", nav="";
  for(const [k,ic,t,g] of pages){ if(g!==grp){ nav+=`<div class="navgrp">${g}</div>`; grp=g; }
    nav+=`<a href="#${k}" ${k===cur?'aria-current="page"':""}><span>${ic3(ic)}</span>${t}${k==="cho-duyet"&&cho().length?`<span class="cnt">${cho().length}</span>`:""}</a>`; }
  const doAnim = cur!==LASTPAGE; LASTPAGE=cur;
  root.innerHTML=`<div class="app ${doAnim?"anim":""}"><aside>${APP==="admin"?`<div class="brand dn"><i class="av">${ic("shield",26)}</i><span>Quản trị hệ thống<small>${esc(ME.email)}</small></span></div>`:`<a class="brand dn" href="#cai-dat" title="Hồ sơ doanh nghiệp"><i class="av">${avatarHtml()}</i><span>${esc(S.cfg.ten||ME.ten_ho||"Doanh nghiệp của bạn")}<small>${esc(ME.email)}</small></span></a>`}<b class="mtitle">${esc(pages.find(p=>p[0]===cur)[2])}</b><nav>${nav}</nav>
   ${APP==="user"?`<div class="sidebox">Doanh thu năm ${HOM_NAY.getFullYear()}<b>${gon(tq.lk)}</b>${(tq.tl*100).toFixed(1)}% ngưỡng ${gon(tq.nguong)}<div class="bar"><div style="width:${Math.min(tq.tl,1)*100}%"></div></div></div>`:""}
   <button class="sidebtn" data-act="doitheme" aria-label="Đổi giao diện sáng/tối">${ic(laToi()?"sun":"moon",20,"inl")}${laToi()?"Giao diện sáng":"Giao diện tối"}</button><button class="sidebtn" data-act="logout">${ic("out",20,"inl")}Đăng xuất</button><div class="sidefoot">Sổ Sách AI</div></aside><main><div class="wrap">${RENDER[cur]()}</div></main>${tabbar(pages,cur)}</div>`; document.body.classList.remove("sheet");
  const ch=document.getElementById("chat"); if(ch) ch.scrollTop=ch.scrollHeight;
  NEWMSG=false;
  document.querySelectorAll(".wrap>*").forEach((el,i)=>el.style.setProperty("--i",i));
  document.querySelectorAll(".grid").forEach(g=>[...g.children].forEach((el,i)=>el.style.setProperty("--i",i)));
  document.querySelectorAll("[data-count]").forEach(el=>{ const v=+el.dataset.count, f=el.dataset.fmt||"gon";
    const out=x=>f==="pct"?x.toFixed(1)+"%":f==="int"?Math.round(x).toLocaleString("vi-VN"):gon(x);
    if(!doAnim||matchMedia("(prefers-reduced-motion: reduce)").matches){ el.textContent=out(v); return; }
    const t0=performance.now(), dur=1100; const step=t=>{ const k=Math.min((t-t0)/dur,1), e=1-Math.pow(1-k,3); el.textContent=out(v*e); if(k<1) requestAnimationFrame(step); };
    requestAnimationFrame(step); });
  const nd=document.querySelector(".gauge .needle"); if(nd){ const a=nd.dataset.a; if(doAnim){ requestAnimationFrame(()=>requestAnimationFrame(()=>nd.style.transform=`rotate(${a}deg)`)); } else nd.style.transform=`rotate(${a}deg)`; }
  if(cur==="quy-tac") thuDoc();
  petRender();
}
function thuDoc(){ const el=document.getElementById("thu"), out=document.getElementById("kqthu"); if(!el) return;
  const ds=docQuyTac(el.value,HOM_NAY); out.innerHTML=ds.map(g=>`<div class="tx"><span>${esc(g.mo_ta)} ${pill(LOAI[g.loai],LOAI_P[g.loai])}</span><span class="a">${tien(g.so_tien)}</span></div>`).join("")||'<p class="sub">Không đọc được số tiền nào.</p>'; }
let NEWMSG=false;
// ===== Đọc ảnh (OCR chạy trên trình duyệt) và giọng nói =====
let NGHE=false, NHAN_DANG=null, TESS=null; const OCR_GOC=new URL("assets/ocr/",location.href).href;
function napTesseract(){ if(TESS) return TESS; TESS=new Promise((ok,loi)=>{ if(window.Tesseract) return ok(window.Tesseract); const sc=document.createElement("script"); sc.src=OCR_GOC+"tesseract.min.js"; sc.onload=()=>ok(window.Tesseract); sc.onerror=()=>{TESS=null;loi(new Error("Không tải được bộ đọc ảnh"));}; document.head.appendChild(sc); }); return TESS; }
function docTuAnh(txt, md){
  const dongs=txt.split(/\n/).map(x=>x.replace(/\s+/g," ").trim()).filter(Boolean);
  const tienRe=/([+\-]?)\s*(\d{1,3}(?:[.,]\d{3})+|\d{4,10})\s*(vnd|vnđ|đ|₫|d)?\b/i;
  let st=null, kq=null;
  for(const d of dongs){ if(/s[ốo] d[ưu]|balance|s[ốo] t[àa]i kho[ảa]n|stk|m[ãa] giao d[ịi]ch|ref|ft\d/i.test(d)) continue;
    const m=d.match(tienRe); if(!m) continue; const v=+m[2].replace(/[.,]/g,""); if(v<1000) continue;
    const diem=(/s[ốo] ti[ềe]n|amount|chuy[ểe]n kho[ảa]n th[àa]nh c[ôo]ng|t[ổo]ng c[ộo]ng|th[àa]nh ti[ềe]n|total/i.test(d)?3:0)+(m[1]==="+"?2:0)+(m[3]?1:0);
    if(!kq||diem>kq.diem) kq={v,diem}; }
  if(kq) st=kq.v;
  let nd=""; const iNd=dongs.findIndex(d=>/n[ộo]i dung|l[ờo]i nh[ắa]n|content|message|di[ễe]n gi[ảa]i|description/i.test(d));
  if(iNd>=0){ nd=dongs[iNd].replace(/^.*?(n[ộo]i dung|l[ờo]i nh[ắa]n|content|message|di[ễe]n gi[ảa]i|description)\s*[:：]?\s*/i,""); if(!nd&&dongs[iNd+1]) nd=dongs[iNd+1]; }
  if(!nd){ const hd=dongs.find(d=>/h[óo]a đ[ơo]n|invoice|bill/i.test(d)); nd=hd||dongs.slice(0,2).join(" "); }
  const ngay=docNgay(txt,md);
  if(st==null) return null;
  let [loai,tc]=phanLoai(nd); if(/h[óo]a đ[ơo]n|nh[ậa]p h[àa]ng|phi[ếe]u xu[ấa]t/i.test(txt)&&loai==="khac") loai="nhap_hang";
  return {ngay,so_tien:st,loai,nguon:"anh",mo_ta:("Ảnh: "+(nd||"chuyển khoản")).slice(0,200),tc:Math.min(tc,.6),phi:0,thue:0};
}
function thuNho(file){ return new Promise(ok=>{ const im=new Image(); const u=URL.createObjectURL(file); im.onload=()=>{ const w=160, h=Math.round(im.height*w/im.width); const c=document.createElement("canvas"); c.width=w; c.height=h; c.getContext("2d").drawImage(im,0,0,w,h); URL.revokeObjectURL(u); try{ ok(c.toDataURL("image/jpeg",.7)); }catch(e){ ok(""); } }; im.onerror=()=>ok(""); im.src=u; }); }
function anhBase64(file,max=1600){ return new Promise((ok,loi)=>{ const im=new Image(), u=URL.createObjectURL(file); im.onload=()=>{ const k=Math.min(1,max/Math.max(im.width,im.height)); const c=document.createElement("canvas"); c.width=Math.round(im.width*k); c.height=Math.round(im.height*k); c.getContext("2d").drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(u); try{ ok({data:c.toDataURL("image/jpeg",.85).split(",")[1],mime:"image/jpeg"}); }catch(e){ loi(e); } }; im.onerror=()=>{ URL.revokeObjectURL(u); loi(new Error("không mở được ảnh")); }; im.src=u; }); }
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
  NEWMSG=true; const url=URL.createObjectURL(file);
  S.chat.push({me:true,t:`<img src="${url}" alt="Ảnh đã gửi" style="max-width:220px;max-height:260px;border-radius:12px;display:block">`,tam:true});
  S.chat.push({me:false,t:`Đang đọc chữ trong ảnh… <span id="ocrpt">0%</span><div class="ocrbar"><i id="ocrbar" style="width:0%"></i></div>`,tam:true});
  render();
  try{
    const T=await napTesseract();
    const r=await T.recognize(file,"vie+eng",{workerPath:OCR_GOC+"worker.min.js",corePath:OCR_GOC+"core",langPath:OCR_GOC+"lang",logger:m=>{ if(m.status==="recognizing text"){ const p=Math.round(m.progress*100); const a=document.getElementById("ocrpt"), b=document.getElementById("ocrbar"); if(a) a.textContent=p+"%"; if(b) b.style.width=p+"%"; } }});
    const txt=(r&&r.data&&r.data.text)||""; S.chat=S.chat.filter(m=>!m.tam);
    const nho=await thuNho(file); S.chat.push({me:true,t:(nho?`<img src="${nho}" alt="Ảnh đã gửi" style="max-width:160px;border-radius:10px;display:block;margin-bottom:4px">`:"")+`${ic("cam",20)} ${esc(file.name||"ảnh chụp")}`});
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
  r.onresult=e=>{ let t=""; for(const x of e.results) t+=x[0].transcript; const el=document.getElementById("o"); if(el) el.value=(goc?goc+"\n":"")+chuanHoaNoi(t); };
  r.onerror=e=>{ toast(e.error==="not-allowed"?"Bạn chưa cho phép dùng micro":"Không nghe rõ, thử lại nhé"); };
  r.onend=()=>{ NGHE=false; NHAN_DANG=null; const el=document.getElementById("o"); const v=el?el.value:""; render(); const el2=document.getElementById("o"); if(el2){ el2.value=v; el2.focus(); } if(v.trim()&&v!==goc) toast("Kiểm tra lại câu vừa nói rồi bấm Gửi"); };
  NGHE=true; const v=o?o.value:""; render(); const el=document.getElementById("o"); if(el) el.value=v; r.start(); log("Nhập liệu (giọng nói)");
}
function chuanHoaNoi(t){ // "ba trăm nghìn" -> "300 nghìn"; "một triệu hai" -> "1 triệu 2"
  const so={"không":0,"một":1,"mốt":1,"hai":2,"ba":3,"bốn":4,"tư":4,"năm":5,"lăm":5,"sáu":6,"bảy":7,"tám":8,"chín":9};
  return t.replace(/((?:(?:không|một|mốt|hai|ba|bốn|tư|năm|lăm|sáu|bảy|tám|chín|mười|mươi|trăm|lẻ|linh)\s*)+)(?=\s*(nghìn|ngàn|triệu|củ|k)(?![a-zà-ỹ]))/gi,(cum)=>{
    const w=cum.trim().toLowerCase().split(/\s+/); let tong=0,cur=0;
    for(const x of w){ if(x==="mười") cur=10; else if(x==="mươi") cur=cur*10; else if(x==="trăm"){ tong+=cur*100; cur=0; } else if(x in so) cur=(cur>=10&&cur%10===0)?cur+so[x]:so[x]; }
    return String(tong+cur)+" "; }).replace(/(triệu|củ)\s+(một|hai|ba|bốn|tư|năm|lăm|sáu|bảy|tám|chín)(?!\p{L})/giu,(m,a,b)=>a+" "+so[b.toLowerCase()]).replace(/\s+/g," ");
}
let DANG_DOC=false;
async function gui(text){
  text=text.trim(); if(!text||DANG_DOC) return; NEWMSG=true; DANG_DOC=true;
  S.chat.push({me:true,t:esc(text).replace(/\n/g,"<br>")});
  S.chat.push({me:false,t:`<span class="sub">${ic("spark",18)} Bé Sổ đang đọc tin nhắn…</span>`,tam:true}); PET.msg=""; PET.hoiNhanh=""; render();
  let tho, cach="", loiAI="";
  try{ const k=await docBangAI(text,HOM_NAY); tho=k.ds; cach=`Đọc bằng AI (${esc(k.model||"Gemini")}, ${((k.ms||0)/1000).toFixed(1)} giây)`; }
  catch(err){ loiAI=err&&err.name==="AbortError"?"quá thời gian chờ":(err&&err.message||String(err)); tho=docQuyTac(chuanHoaNoi(text),HOM_NAY).map(g=>({...g,doc:"quy_tac"})); cach=`AI tạm không trả lời (${esc(loiAI)}), mình đọc bằng bộ quy tắc`; }
  DANG_DOC=false; S.chat=S.chat.filter(m=>!m.tam);
  const ds=ghiNhan(tho);
  { const hoiN=ds.filter(g=>g.tt!=="da_ghi").length; PET.tt=!ds.length?"hoi":hoiN?"hoi":"vui";
    PET.msg=!ds.length?"Mình chưa thấy số tiền nào. Bạn ghi rõ hơn chút nha, ví dụ <i>bán 2 áo 300k</i>.":hoiN?`${ds.length-hoiN?`Đã ghi ${ds.length-hoiN} khoản. `:""}Có <b>${hoiN} khoản</b> mình chưa chắc, bạn chọn giúp mình nha.`:`Xong! Mình đã ghi <b>${ds.length} khoản</b> vào sổ.`; PET.tipDen=Date.now()+6000; setTimeout(petRender,6100); }
  log("Nhập liệu (chat)",{so_gd:ds.length,doc:loiAI?"quy_tac":"ai",loi_ai:loiAI||undefined});
  if(!ds.length) S.chat.push({me:false,t:"Mình chưa thấy số tiền nào trong tin này. Bạn ghi rõ hơn giúp mình, ví dụ <i>bán 2 áo 300k</i>."+`<div class="sub" style="font-size:.78rem;margin-top:4px">${cach}</div>`});
  else { const d={da_ghi:0,cho_duyet:0,trung:0}; ds.forEach(g=>d[g.tt]++);
    const hieu=ds.filter(g=>g.ly_do).map(g=>`<li>${tien(g.so_tien)}: ${esc(g.ly_do)}</li>`).join("");
    S.chat.push({me:false,t:`Mình đọc được <b>${ds.length} giao dịch</b>: ${d.da_ghi} đã tự ghi sổ${d.cho_duyet?`, <b>${d.cho_duyet} cần bạn xác nhận</b>`:""}${d.trung?`, <b>${d.trung} nghi trùng</b>`:""}.${hieu?`<ul style="margin:6px 0 0;padding-left:18px;font-size:.86rem">${hieu}</ul>`:""}<div class="sub" style="font-size:.78rem;margin-top:4px">${cach}</div>`,ids:ds.map(g=>g.id)});
    ds.forEach(g=>{ if(g.tt!=="da_ghi") S.hoi.push(g.id); }); }
  luu(); render();
}
document.addEventListener("change",e=>{ if(e.target&&e.target.id==="fanh"&&e.target.files&&e.target.files[0]) guiAnh(e.target.files[0]); });
document.addEventListener("click",e=>{
  const b=e.target.closest("button,[data-act],[data-aiche]"); if(!b) return; const a=b.dataset;
  if(a.act&&(a.act.startsWith("a_")||a.act==="doimk")){ e.preventDefault(); xuLyAuth(a,b); return; }
  if(APP==="admin"&&(a.tksel!==undefined||["tktai","tkxn","tkluu"].includes(a.act))){ if(a.di){ location.hash="tai-khoan"; } xuLyAdmin(a,b); return; }
  if(a.act==="logout"){ (async()=>{ try{ log("Đăng xuất"); luu(); await AUTH.dangXuat(); }catch(err){} ME=null; S=null; AV={mode:"dang-nhap",email:""}; TK_SEL=""; history.replaceState(null,"",location.pathname+location.search); render(); })(); return; }
  else if(a.act==="mau"){ napMau(); toast("Đã nạp dữ liệu mẫu"); location.hash="tong-quan"; render(); }
  else if(a.act==="aisoat"){ const ds=S.tx.filter(t=>t.nguon==="sao_ke"&&t.so_tien>0&&!t.ai&&!t.quen); b.disabled=true; b.textContent="AI đang soát…";
    aiSoatTienVao(ds).then(k=>{ if(!k){ toast("Chưa gọi được AI, vẫn giữ kết quả bộ quy tắc."); render(); } }); }
  else if(a.act==="dkxem"){ e.preventDefault(); moDieuKhoan(); }
  else if(a.act==="dkdongy"){ const ok=["dk1","dk2","dk3"].every(id=>document.getElementById(id)?.checked); if(!ok){ toast("Bạn cần đánh dấu cả 3 ô xác nhận."); return; }
    const che=(document.querySelector('input[name="aiche"]:checked')||{}).value||"tu_ghi";
    S.cfg.dk=DK_VER; S.cfg.dk_luc=new Date().toISOString(); S.cfg.ai_che_do=che; log("Đồng ý điều khoản",{phien_ban:DK_VER,che_do_ai:che}); luu();
    if(AUTH.dongYDK) AUTH.dongYDK(DK_VER).catch(()=>{}); render(); toast("Cảm ơn bạn. Bắt đầu ghi sổ thôi!"); }
  else if(a.aiche){ S.cfg.ai_che_do=a.aiche; log("Đổi chế độ xác nhận AI",{che_do:a.aiche}); luu(); render(); toast(AI_CHE[a.aiche][0]); }
  else if(a.act==="ainap"){ AI_NK.nap=0; napNhatKyAI(true); }
  else if(a.act==="gui"){ gui(document.getElementById("o").value); }
  else if(a.act==="anh"){ const f=document.getElementById("fanh"); if(f){ f.value=""; f.click(); } }
  else if(a.act==="mic"){ batMic(); }
  else if(a.goiy){ gui(a.goiy); }
  else if(a.act==="petgui"){ const o=document.getElementById("po"); const v=o?o.value:""; if(o) o.value=""; hoiBeSo(v); }
  else if(a.act==="petxoa"){ S.petchat=[]; luu(); petRender(); }
  else if(a.act==="doitheme"){ GD.theme=laToi()?"light":"dark"; luuGD(); render(); }
  else if(a.act==="petdong"){ moPet(false); }
  else if(a.act==="petmo"){ PET_MO=false; petRender(); }
  else if(a.act==="petanh"){ const f=document.getElementById("pfanh"); if(f){ f.value=""; f.click(); } }
  else if(a.act==="themloai"){ THEM_LOAI=!THEM_LOAI; render(); if(THEM_LOAI) setTimeout(()=>document.getElementById("lr_ten")?.focus(),30); }
  else if(a.act==="luuloai"){ const ten=giaTri("lr_ten").trim(), nhom=giaTri("lr_nhom")||"ban_hang"; if(!ten){ toast("Nhập tên loại"); return; }
    S.cfg.loai_rieng=loaiRieng(); if(S.cfg.loai_rieng.some(x=>bodau(x.ten)===bodau(ten))){ toast("Đã có loại này"); return; }
    S.cfg.loai_rieng.push({id:"lr"+Date.now().toString(36),ten,nhom}); THEM_LOAI=false; log("Thêm loại riêng",{ten,nhom}); luu(); render(); toast(`Đã thêm loại "${ten}"`); }
  else if(a.xoaloai){ S.cfg.loai_rieng=loaiRieng().filter(x=>x.id!==a.xoaloai); S.tx.forEach(t=>{ if(t.nhan===a.xoaloai) delete t.nhan; }); log("Xóa loại riêng"); luu(); render(); }
  else if(a.xnr){ const [id,rid]=a.xnr.split(":"); const t=S.tx.find(x=>x.id==id), r=loaiRieng().find(x=>x.id===rid); if(!t||!r) return;
    Object.assign(t,{tt:"da_ghi",tc:1,loai:r.nhom,nhan:r.id}); log("Duyệt giao dịch",{id:t.id,ket_qua:"da_ghi",loai_rieng:r.ten});
    S.chat.push({me:false,t:`Đã ghi khoản ${tien(t.so_tien)} là <b>${esc(r.ten)}</b>.`}); PET.tt="vui"; PET_FX="vui"; PET_FX_DEN=Date.now()+1800; setTimeout(petRender,1900); PET.msg=`Đã ghi vào loại <b>${esc(r.ten)}</b>.`; luu(); render(); }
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
  else if(a.act==="mfa_tat"){ chay(b,async()=>{ await AUTH.mfaTat(a.id); await napMFA(); log("Tắt bảo mật 2 lớp"); toast("Đã tắt bảo mật 2 lớp"); render(); }); }
  else if(a.xn){ const [id,tt,loai]=a.xn.split(":"); const t=S.tx.find(x=>x.id==id); const cu=t.loai; t.tt=tt; t.tc=1; if(loai){ t.loai=loai; delete t.nhan; } if(tt==="da_ghi") { PET.tt="vui"; PET.msg=""; PET_FX="vui"; PET_FX_DEN=Date.now()+1800; setTimeout(petRender,1900); }
    log("Duyệt giao dịch",{id:t.id,ket_qua:tt,sua:!!(loai&&loai!==cu)}); const nho=tt==="da_ghi"?nhoNguoi(t,t.loai):""; if(nho) setTimeout(()=>toast(nho.trim()),50);
    if(location.hash==="#tro-ly") S.chat.push({me:false,t:`Đã ${tt==="da_ghi"?"ghi sổ":"bỏ"} khoản ${tien(t.so_tien)}${loai?` là <b>${LOAI[loai]}</b>`:""}. Cảm ơn bạn!`});
    luu(); render(); }
  else if(a.ghi){ const t=S.tx.find(x=>x.id==a.ghi); let lo=document.getElementById("lo"+t.id).value, nhan;
    if(lo.startsWith("r:")){ const r=loaiRieng().find(x=>x.id===lo.slice(2)); nhan=r&&r.id; lo=r?r.nhom:"khac"; }
    if(lo==="khac"){ SUA.add(t.id); render(); toast("Hãy chọn loại giao dịch trước khi ghi sổ"); return; }
    const ke=document.getElementById("ke"+t.id); if(ke) t.kenh=ke.value; if(nhan) t.nhan=nhan; else delete t.nhan; SUA.delete(t.id);
    const st=Math.abs(Math.round(+document.getElementById("st"+t.id).value||0)), ng=document.getElementById("ng"+t.id).value||t.ngay;
    log("Duyệt giao dịch",{id:t.id,ket_qua:"da_ghi",sua:lo!==t.loai||st!==t.so_tien}); Object.assign(t,{tt:"da_ghi",loai:lo,so_tien:t.so_tien<0?-st:st,ngay:ng,tc:1}); const nho=nhoNguoi(t,lo); luu(); toast("Đã ghi sổ."+nho); render(); }
  else if(a.tabso){ TAB_SO=a.tabso; render(); }
  else if(a.soxep){ SO_XEP=a.soxep; render(); }
  else if(a.act==="soxoatim"){ e.preventDefault(); SO_TIM=""; render(); }
  else if(a.act==="themnhac"){ const nd=document.getElementById("nd").value.trim(); if(!nd) return; S.nhac.push({id:Date.now(),nd,han:document.getElementById("han").value,xong:false}); S.nhac.sort((x,y)=>x.han.localeCompare(y.han)); luu(); render(); }
  else if(a.xoanhac){ S.nhac=S.nhac.filter(n=>n.id!=a.xoanhac); luu(); render(); }
  else if(a.act==="hoi"){ CAU=document.getElementById("cau").value.trim(); if(CAU) log("Hỏi đáp",{cau_hoi:CAU}); luu(); render(); }
  else if(a.act==="luucd"){ const _mst=(giaTri("c_mst")||"").replace(/[\s.]/g,""); if(_mst&&!/^\d{10}(-?\d{3})?$|^\d{12}$/.test(_mst)){ toast("Mã số thuế gồm 10 số (có thể thêm -3 số) hoặc 12 số"); return; } S.cfg.dia_chi=(giaTri("c_dc")||"").trim(); S.cfg.mst=_mst; S.cfg.dai_dien=(giaTri("c_dd")||"").trim(); S.cfg.ten=document.getElementById("ten").value.trim()||S.cfg.ten; ME.ten_ho=S.cfg.ten; AUTH.capNhatTK(ME.id,{ten_ho:S.cfg.ten}).catch(()=>{}); log("Lưu hồ sơ",{ten:S.cfg.ten}); luu(); toast("Đã lưu hồ sơ"); render(); }
  else if(a.act==="reset"){ if(b.dataset.confirm){ S=moi(); S.cfg.ten=ME.ten_ho||""; apDungCfg(); log("Xóa dữ liệu sổ"); luu(); history.replaceState(null,"",location.pathname+location.search); render(); toast("Đã đặt lại demo"); } else { b.dataset.confirm="1"; b.textContent="Bấm lần nữa để xác nhận xóa"; } }
  else if(a.act==="luutk"){ ["ban_hang","nhap_hang","ca_nhan"].forEach(l=>HT.tk[l]=document.getElementById("tk_"+l).value.split(",").map(x=>x.trim().toLowerCase()).filter(Boolean)); log("Sửa từ khóa"); luu(); toast("Đã lưu từ khóa"); render(); }
  else if(a.act==="mdtk"){ HT.tk=JSON.parse(JSON.stringify(TK_MD)); logHT("Khôi phục từ khóa mặc định"); luu(); render(); }
  else if(a.act==="duyetnhanh"){ const doan=cho().filter(t=>t.tt==="cho_duyet"&&t.loai!=="khac"&&!t.lech&&!(t.ai&&t.ai.nghi)); doan.forEach(t=>{ t.tt="da_ghi"; t.tc=1; }); log("Duyệt nhanh",{so_gd:doan.length}); luu(); toast(`Đã ghi sổ ${doan.length} khoản`); render(); }
  else if(a.knsel!==undefined){ KN_SEL=a.knsel; render(); if(KN_SEL) setTimeout(()=>document.getElementById("knbox")?.scrollIntoView({behavior:"smooth",block:"center"}),60); }
  else if(a.kncach){ const [k,c]=a.kncach.split(":"); S.kn[k].cach=c; luu(); render(); }
  else if(a.knbat){ const k=a.knbat; const dy=document.getElementById("dongy"); if(dy&&!dy.checked){ toast("Hãy tích ô đồng ý trước khi cấp quyền"); dy.closest(".consent").classList.add("nhac"); return; } S.kn[k].capLuc=nowStr(); Object.assign(S.kn[k],{on:true,cach:"api"}); log("Kết nối",{nguon:knSrc(k)[1]}); const kq=dongBo(k); luu(); render(); toast(`Đã kết nối ${knSrc(k)[1]}: ${kq.da_ghi} tự ghi, ${kq.cho_duyet} chờ duyệt`); }
  else if(a.kntat){ S.kn[a.kntat].on=false; log("Ngắt kết nối",{nguon:knSrc(a.kntat)[1]}); KN_SEL=""; luu(); render(); }
  else if(a.db){ const kq=dongBo(a.db); luu(); render(); toast(`${knSrc(a.db)[1]}: ${kq.da_ghi} tự ghi, ${kq.cho_duyet} chờ duyệt${kq.trung?`, ${kq.trung} nghi trùng`:""}${kq.bo_qua?`, ${kq.bo_qua} tiền sàn về`:""}`); }
  else if(a.act==="spbat"||a.act==="spdoi"){ if(a.act==="spdoi"&&!b.dataset.confirm){ b.dataset.confirm=1; b.textContent="Bấm lần nữa: khóa cũ sẽ hết hiệu lực"; return; }
    (async()=>{ try{ const moi=a.act==="spdoi"; S.kn.sepay=S.kn.sepay||{}; SP.khoa=await SPAPI.khoa(moi); SP.loi=""; SP.napK=1; Object.assign(S.kn.sepay,{on:true,cach:"api",capLuc:S.kn.sepay.capLuc||nowStr()});
      log(moi?"Đổi khóa SePay":"Bật SePay"); luu(); render(); toast(moi?"Đã đổi khóa. Nhớ dán khóa mới vào SePay.":"Đã tạo khóa. Làm theo 4 bước bên dưới."); }catch(e){ toast("Không tạo được khóa: "+(e.message||e)); } })(); }
  else if(a.act==="sptat"){ if(!b.dataset.confirm){ b.dataset.confirm=1; b.textContent="Bấm lần nữa để tắt"; return; } S.kn.sepay.on=false; log("Tắt SePay"); luu(); render(); toast("Đã tắt. Muốn dừng hẳn, xóa webhook trong SePay."); }
  else if(a.act==="sphien"){ SP.hien=!SP.hien; render(); }
  else if(a.act==="splay"){ nhanSePay(false); render(); }
  else if(a.act==="spthu"){ spGiaLap(); toast("SePay (giả lập) vừa gửi 1 giao dịch. Bấm Lấy giao dịch mới."); }
  else if(a.spcopy){ const t=a.spcopy==="url"?SP_URL:SP.khoa; (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast("Đã chép")).catch(()=>toast("Không chép được, hãy chọn và chép tay")); }
  else if(a.act==="dbtatca"){ let n=0; SAN.concat(NH).forEach(x=>{ if(S.kn[x[0]]?.on&&duoc(x[0])){ const kq=dongBo(x[0]); n+=kq.da_ghi+kq.cho_duyet+kq.trung+kq.bo_qua; } }); luu(); render(); toast(`Đã cập nhật ${n} giao dịch mới`); }
  else if(a.kncsv){ const kq=docFile(a.kncsv,document.getElementById("kncsv").value); knKetQua(kq); }
  else if(a.knsms){ const k=a.knsms, txt=document.getElementById("knsms").value; const ds=docQuyTac(txt,HOM_NAY,"sao_ke").map(g=>({...g,mo_ta:knSrc(k)[1]+" · "+g.mo_ta,tc:S.kn[k].mucdich==="lan"?Math.min(g.tc,.6):g.tc}));
    if(!ds.length){ toast("Chưa thấy số tiền nào"); return; } const tx=ghiNhanKN(ds), kq={da_ghi:0,cho_duyet:0,trung:0,bo_qua:0}; tx.forEach(g=>kq[g.tt]++);
    Object.assign(S.kn[k],{on:true,cach:"sms",last:nowStr(),lastTs:Date.now(),n:(S.kn[k].n||0)+tx.length}); S.dongbo.unshift({t:nowStr(),k,n:tx.length,...kq,file:1}); log("Đọc tin nhắn ngân hàng",{nguon:knSrc(k)[1],so_gd:tx.length}); luu(); render(); toast(`Đọc được ${tx.length} giao dịch: ${kq.da_ghi} tự ghi, ${kq.cho_duyet} chờ duyệt`); }
  else if(a.quenxoa){ delete S.quen[a.quenxoa]; log("Quên người chuyển",{ten:a.quenxoa}); luu(); render(); }
  else if(a.act==="xuat"){ xuatSo(); }
  else if(a.act==="maunhap"){ e.preventDefault(); taiMauNhap(); }
  else if(a.act==="saoluu"){ taiFile(`so-sach-ai-sao-luu-${iso(HOM_NAY)}.json`,JSON.stringify({ban:"sosach-v1",luc:new Date().toISOString(),S},null,1),"application/json"); }
  else if(a.act==="menu"){ document.body.classList.toggle("sheet"); }
  else if(a.xoavb){ const f=HT.legal.splice(+a.xoavb,1)[0]; log("Xóa văn bản",{file:f.ten}); luu(); render(); }
});
// ===== Bé Sổ nổi: kéo thả khắp màn hình, bấm để mở khung chat nhỏ =====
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
let PETPOS=null, PET_MO=false, PET_FX="", PET_FX_DEN=0, PET_VAO=false, PET_HD=Date.now(), PET_CHOC=[];
const LINH_VAT=[["dino","Khủng long","Bé Sổ mặc định, hiền lành"],["kylan","Kỳ lân hồng","Vui nhộn, hay làm nũng"],["caheo","Cá heo thủy thủ","Lanh lợi, mê biển cả"],["koala","Gấu koala","Hiền lành, hay e thẹn"],["mulen","Bé mũ len","Lém lỉnh, hay gãi đầu"],["bekl","Bé đồ khủng long","Tinh nghịch, hay thả tim"]];
const LV=()=>{ const k=(typeof S!=="undefined"&&S&&S.cfg&&S.cfg.lv)||"dino"; return LINH_VAT.some(x=>x[0]===k)?k:"dino"; };
const DINO=n=>`<img src="assets/${LV()}/${n}.webp" alt="" draggable="false">`;
function petAnh(){ const now=Date.now(), f=document.getElementById("petfab");
  if(f&&f.classList.contains("keo")) return "chay";
  if(PET_FX&&now<PET_FX_DEN) return PET_FX;
  if(DANG_DOC||PET_HOI) return "xoay";
  if(PET.tt==="vui"&&now<(PET.tipDen||0)) return "vui";
  if(PET.tt==="hoi"&&cho().length) return "tomo";
  if(now-PET_HD>60000&&!PET_MO) return "ngu";
  return "ngoi"; }
function petFx(anh,ms,loi){ PET_FX=anh; PET_FX_DEN=Date.now()+ms; if(loi){ PET.msg=loi; PET.tipDen=Date.now()+ms; } petRender(); setTimeout(petRender,ms+60); }
function petChao(){ const ten=(S&&S.cfg&&S.cfg.ten)||(ME&&ME.ten_ho)||"bạn"; PET_VAO=true; PET_FX="dibo"; PET_FX_DEN=Date.now()+1600;
  setTimeout(()=>{ PET_VAO=false; petFx("vaytay",4200,`Chào <b>${esc(ten)}</b>! Hôm nay bán gì, chi gì cứ nhắn mình nha.`); },1600); }
const HD_URL = CFG_SB.supabaseUrl ? CFG_SB.supabaseUrl.replace(/\/$/,"")+"/functions/v1/"+(window.SOSACH_HD_FN||"hoi-dap") : "";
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
    clearTimeout(h); const j=await r.json(); if(!j.ok){ aiLog({ham:"hoi-dap",che_do:"hoi_dap",ket_qua:j.het_luot?"het_luot":"loi"}); throw new Error(j.loi||"lỗi"); } tl=j.tra_loi;
    const at=j.an_toan||{}; aiLog({ham:"hoi-dap",che_do:"hoi_dap",model:j.model,ms:j.ms,ket_qua:at.chan?"chan":(at.diem||0)>0?"nghi_ngo":"ok",diem_injection:at.diem||0,dau_hieu:at.dau_hieu||[]});
  }catch(err){ console.warn("Bé Sổ hỏi đáp lỗi:",err); tl=hdDuPhong(cau); var loiHD=true; }
  PET_HOI=false; S.petchat.push({me:false,t:tl}); if(S.petchat.length>60) S.petchat=S.petchat.slice(-60); luu();
  petFx(typeof loiHD!=="undefined"&&loiHD?"buon":"vui",loiHD?2600:1600); }
const HOI_NHANH=["Bạn muốn hỏi gì nè? Luật thuế cho shop online, hay cách dùng Sổ Sách AI?","Có chỗ nào trong ứng dụng bạn chưa biết dùng không? Hỏi mình nha!","Thắc mắc về thuế sàn, hóa đơn, sổ sách? Mình tra giúp cho.","Cần mình chỉ chỗ đổi ngưỡng, thêm loại riêng hay bật bảo mật 2 lớp không?"];
function petChoc(){ const now=Date.now(); PET_CHOC=PET_CHOC.filter(t=>now-t<2200); PET_CHOC.push(now); const n=PET_CHOC.length;
  if(n>=3){ PET_CHOC=[]; petFx("gian",3000,["Hứ! Đừng chọc mình nữa mà…","Ê! Nhột quá đó nha!","Chọc nữa là mình cọc thật á!"][Math.floor(Math.random()*3)]); return; }
  if(n===2){ petFx("ngac",900); return; }
  if(PET_MO){ moPet(false); return; }
  PET.hoiNhanh=HOI_NHANH[Math.floor(Math.random()*HOI_NHANH.length)]; moPet(true); petFx("tomo",2600); }
document.addEventListener("pointermove",()=>{ const ngu=Date.now()-PET_HD>60000; PET_HD=Date.now(); if(ngu&&document.getElementById("petfab")) petFx("ngac",1400,"Ơ, bạn quay lại rồi!"); },{passive:true});
setInterval(()=>{ const f=document.getElementById("petfab"); if(!f) return; if(Date.now()-PET_HD>60000&&!f.classList.contains("a-ngu")) petRender(); else if(f.classList.contains("a-ngoi")&&!PET_MO&&Math.random()<.4) petFx("nhay",1500); },15000); try{ PETPOS=JSON.parse(localStorage.getItem("sosach_pet")||"null"); }catch(e){}
function petViTri(){ const w=innerWidth,h=innerHeight, p=PETPOS||{x:w-110,y:h-(w<900?200:130)}; return {x:Math.min(Math.max(p.x,4),w-108),y:Math.min(Math.max(p.y,4),h-108)}; }
function datPanel(){ const pc=document.getElementById("petchat"), fab=document.getElementById("petfab"); if(!pc||!fab) return;
  const r=fab.getBoundingClientRect(), W=Math.min(350,innerWidth-16); pc.style.width=W+"px"; const H=pc.offsetHeight||440;
  const cl=(v,a,b)=>Math.max(a,Math.min(v,b)); let x, y;
  if(innerWidth<=640){ x=8; y=cl(innerHeight-H-84,8,innerHeight-H-8); } // điện thoại: khung chat nằm dưới, Bé Sổ tạm ẩn
  else if(r.top>=H+18){ x=r.left+r.width/2-W/2; y=r.top-H-10; }       // đủ chỗ phía trên
  else if(innerHeight-r.bottom>=H+18){ x=r.left+r.width/2-W/2; y=r.bottom+10; } // đủ chỗ phía dưới
  else { x=r.left>=W+18?r.left-W-10:r.right+10; y=r.top+r.height-H; }  // không thì đặt bên cạnh, không che Bé Sổ
  pc.style.left=cl(x,8,innerWidth-W-8)+"px"; pc.style.top=cl(y,8,innerHeight-H-8)+"px"; }
function moPet(mo){ PET_MO=mo; if(!mo) PET.hoiNhanh=""; PET.tipDen=0; petRender(); if(mo) setTimeout(()=>{ const o=document.getElementById("po"); if(o&&innerWidth>640) o.focus(); },40); }
function ganKeo(el){ let d=null;
  el.addEventListener("pointerdown",e=>{ if(e.button) return; const r=el.getBoundingClientRect(); d={sx:e.clientX,sy:e.clientY,ox:r.left,oy:r.top,keo:false}; try{ el.setPointerCapture(e.pointerId); }catch(_){} });
  el.addEventListener("pointermove",e=>{ if(!d) return; const dx=e.clientX-d.sx, dy=e.clientY-d.sy; if(!d.keo&&Math.hypot(dx,dy)<6) return;
    if(!d.keo){ d.keo=true; el.classList.add("keo"); el.className=el.className.replace(/\ba-\w+/,"a-chay"); const im=el.querySelector("img"); if(im) im.src=`assets/${LV()}/chay.webp`; }
    if(Math.abs(e.movementX||0)>0) el.style.setProperty("--lat",(e.movementX<0)?-1:1); PETPOS={x:d.ox+dx,y:d.oy+dy}; const q=petViTri(); el.style.left=q.x+"px"; el.style.top=q.y+"px"; datPanel(); });
  el.addEventListener("pointerup",()=>{ if(!d) return; const keo=d.keo; d=null; el.classList.remove("keo");
    if(keo){ PETPOS=petViTri(); try{ localStorage.setItem("sosach_pet",JSON.stringify(PETPOS)); }catch(_){} el.style.removeProperty("--lat"); petRender(); }
    else petChoc(); });
  el.addEventListener("pointercancel",()=>{ d=null; el.classList.remove("keo"); });
  el.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); moPet(!PET_MO); } }); }
function petRender(){
  let fab=document.getElementById("petfab"), pc=document.getElementById("petchat");
  if(!(ME&&APP==="user"&&S)||GD.pet===false){ if(fab) fab.remove(); if(pc) pc.remove(); PET_MO=false; return; }
  if(!fab){ fab=document.createElement("div"); fab.id="petfab"; fab.tabIndex=0; fab.setAttribute("role","button"); fab.setAttribute("aria-label","Bé Sổ: kéo để di chuyển, bấm để chat nhanh, chọc liên tục là giận"); document.body.appendChild(fab); ganKeo(fab); petChao(); }
  const q=petViTri(); fab.style.left=q.x+"px"; fab.style.top=q.y+"px";
  const anh=petAnh(); fab.className="a-"+anh+(fab.classList.contains("keo")?" keo":"")+(PET_MO?" mo":"")+(PET_VAO?" vao":"");
  const n=cho().length, tip=!PET_MO&&(DANG_DOC||Date.now()<(PET.tipDen||0));
  fab.innerHTML=DINO(anh)+(n?`<span class="pbadge">${n}</span>`:"")+(tip?`<div class="ptip">${DANG_DOC?"Đang đọc, chờ mình xíu nha…":(PET.msg||petLoi())}</div>`:"");
  if(!PET_MO){ if(pc) pc.remove(); return; }
  const giu=pc&&pc.querySelector("#po")?pc.querySelector("#po").value:"", fo=document.activeElement&&document.activeElement.id==="po";
  if(!pc){ pc=document.createElement("div"); pc.id="petchat"; pc.setAttribute("role","dialog"); pc.setAttribute("aria-label","Chat nhanh với Bé Sổ"); document.body.appendChild(pc); }
  const hoi=S.tx.filter(t=>S.hoi.includes(t.id)&&(t.tt==="cho_duyet"||t.tt==="trung")).slice(0,2);
  const ms=(S.petchat||[]).slice(-20).map(m=>`<div class="msg ${m.me?"me":""}"><div class="who">${m.me?"Bạn":"Bé Sổ"}</div>${m.me?esc(m.t):mdNhe(m.t)}</div>`).join("")+(PET_HOI?`<div class="msg dang"><div class="who">Bé Sổ</div><span class="dots"><i></i><i></i><i></i></span></div>`:"");
  const goiY=(S.petchat||[]).length?"":`<div class="pgoiy">${GOI_Y_PET.map(q=>`<button class="chipq" data-pgoiy="${esc(q)}">${esc(q)}</button>`).join("")}</div>`;
  pc.innerHTML=`<div class="pc-head"><span class="pc-av">${DINO("nhay")}</span><div><b>Bé Sổ</b><small>${PET_HOI?"đang nghĩ…":"hỏi đáp: luật & cách dùng"}</small></div>${(S.petchat||[]).length?`<button class="pc-mo" data-act="petxoa">Xóa chat</button>`:""}<button class="pc-x" data-act="petdong" aria-label="Đóng khung chat">×</button></div>
   <div class="pc-body" id="pcbody">${ms||`<div class="msg"><div class="who">Bé Sổ</div>Chào bạn! Đây là góc <b>hỏi đáp riêng</b> của mình: hỏi về <b>thuế, hóa đơn, sổ sách</b> cho hộ kinh doanh, hoặc <b>cách dùng</b> Sổ Sách AI. Muốn ghi giao dịch thì vào trang <a href="#tro-ly">Trợ lý ghi sổ</a> nha.</div>`}${PET.hoiNhanh?`<div class="msg hoinhanh"><div class="who">Bé Sổ</div>${esc(PET.hoiNhanh)}</div>`:""}</div>
   ${goiY}<div class="pc-in"><textarea id="po" rows="1" placeholder="Hỏi về luật thuế hoặc cách dùng…" aria-label="Câu hỏi cho Bé Sổ"></textarea><button class="btn pri sm" data-act="petgui" aria-label="Gửi">${ic("send",18)}</button></div>`;
  const o=pc.querySelector("#po"); o.value=giu; if(fo) o.focus();
  const b=pc.querySelector("#pcbody"); b.scrollTop=b.scrollHeight; datPanel(); }
addEventListener("resize",()=>petRender());
document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&PET_MO) moPet(false); if(e.target.id==="po"&&e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); const v=e.target.value; e.target.value=""; hoiBeSo(v); } });
document.addEventListener("change",e=>{ if(e.target&&e.target.id==="pfanh"&&e.target.files&&e.target.files[0]) guiAnh(e.target.files[0]); });
document.addEventListener("keydown",e=>{
  if(e.target.id==="o"&&e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); gui(e.target.value); }
  if(e.target.id==="cau"&&e.key==="Enter"){ e.preventDefault(); document.querySelector('[data-act="hoi"]').click(); }
  if(e.key==="Enter"&&e.target.tagName==="INPUT"&&e.target.closest(".authcard")){ e.preventDefault(); document.querySelector(".authcard .btn.pri")?.click(); }
  if(e.target.id==="tkloc"&&e.key==="Enter"){ TK_LOC=e.target.value; render(); }
});
document.addEventListener("input",e=>{
  if(e.target.id==="heso"){ S.heso=+e.target.value; luu(); const y=window.scrollY; render(); window.scrollTo(0,y); }
  if(e.target.id==="thu") thuDoc();
});
document.addEventListener("change",e=>{
  if(e.target.id==="ky"){ KY=e.target.value; render(); }
  if(e.target.id==="tkloc"){ TK_LOC=e.target.value; render(); }
  if(e.target.id==="tktt"){ TK_TT=e.target.value; render(); }
  if(e.target.id==="loc"){ LOC=e.target.value; render(); }
  if(e.target.id==="sotim"){ SO_TIM=e.target.value; render(); }
  if(e.target.dataset.nhac){ const n=S.nhac.find(x=>x.id==e.target.dataset.nhac); n.xong=e.target.checked; luu(); render(); }
  if(e.target.dataset.knmd){ S.kn[e.target.dataset.knmd].mucdich=e.target.value; luu(); toast(e.target.value==="lan"?"Mọi khoản tiền vào tài khoản này sẽ hỏi lại bạn":"Đã đặt là tài khoản kinh doanh"); }
  if(e.target.id==="knfile"){ const f=e.target.files[0]; if(!f) return; const r=new FileReader(); r.onload=()=>knKetQua(docFile(e.target.dataset.k,String(r.result))); r.readAsText(f,"utf-8"); }
  if(e.target.id==="anhdn"){ const f=e.target.files[0]; e.target.value=""; if(!f) return; const im=new Image(), u=URL.createObjectURL(f); im.onload=()=>{ URL.revokeObjectURL(u); moCatAnh(im); }; im.onerror=()=>{ URL.revokeObjectURL(u); toast("Không mở được ảnh này"); }; im.src=u; }
  if(e.target.id==="nhapso"){ const f=e.target.files[0]; e.target.value=""; if(f) nhapFileCuaToi(f); }
  if(e.target.id==="khoiphuc"){ const f=e.target.files[0]; if(!f) return; const r=new FileReader(); r.onload=()=>{ try{ const d=JSON.parse(String(r.result)); if(d.ban!=="sosach-v1"||!d.S||!Array.isArray(d.S.tx)) throw 0; S=d.S; delete S.role; delete S.tk; delete S.legal; S.cfg=S.cfg||{}; apDungCfg(); S.log=S.log||[]; S.kn=S.kn||{}; S.dongbo=S.dongbo||[]; log("Khôi phục dữ liệu",{so_gd:S.tx.length}); luu(); render(); toast(`Đã khôi phục ${S.tx.length} giao dịch`); }catch(err){ toast("File không đúng định dạng sao lưu của Sổ Sách AI"); } }; r.readAsText(f); }
  if(e.target.id==="fl"){ [...e.target.files].forEach(f=>{ const r=new FileReader(); r.onload=()=>{ HT.legal.push({ten:f.name,text:String(r.result)}); log("Nạp văn bản",{file:f.name}); luu(); render(); }; r.readAsText(f); }); }
});
/* Khung chỉnh ảnh đại diện: kéo để chọn vị trí, thanh trượt / con lăn để phóng to, nút xoay */
function moCatAnh(im){
  const V=280, RA=192, d=document.createElement("dialog"); d.className="catanh"; d.setAttribute("aria-label","Chỉnh ảnh đại diện");
  d.innerHTML=`<h3>Chỉnh ảnh đại diện</h3><p class="sub">Kéo ảnh để chọn phần muốn hiện. Dùng thanh trượt hoặc con lăn chuột để phóng to.</p>
   <div class="cat-khung"><canvas width="${V*2}" height="${V*2}"></canvas></div>
   <div class="cat-dk"><span aria-hidden="true">−</span><input type="range" min="1" max="4" step="0.01" value="1" aria-label="Phóng to"><span aria-hidden="true">+</span><button type="button" class="btn sm ghost" data-c="xoay" title="Xoay 90°">↻ Xoay</button></div>
   <div class="row cat-nut"><button type="button" class="btn ghost" data-c="huy">Hủy</button><button type="button" class="btn pri" data-c="ok">Lưu ảnh</button></div>`;
  document.body.appendChild(d);
  const cv=d.querySelector("canvas"), sl=d.querySelector("input"); let z=1, ox=0, oy=0, rot=0;
  const kt=()=>rot%180?[im.height,im.width]:[im.width,im.height];
  const tl=n=>{ const [w,h]=kt(); return Math.max(n/w,n/h)*z; };
  const kep=()=>{ const [w,h]=kt(), s=tl(V), mx=Math.max(0,(w*s-V)/2), my=Math.max(0,(h*s-V)/2); ox=Math.min(mx,Math.max(-mx,ox)); oy=Math.min(my,Math.max(-my,oy)); };
  const ve=(c,n)=>{ const g=c.getContext("2d"), r=n/V, s=tl(n); g.setTransform(1,0,0,1,0,0); g.fillStyle="#fff"; g.fillRect(0,0,n,n); g.imageSmoothingQuality="high";
    g.translate(n/2+ox*r,n/2+oy*r); g.rotate(rot*Math.PI/180); g.drawImage(im,-im.width*s/2,-im.height*s/2,im.width*s,im.height*s); };
  const lai=()=>{ kep(); ve(cv,V*2); };
  const dong=()=>{ d.close(); d.remove(); };
  let keo=null;
  cv.addEventListener("pointerdown",e=>{ keo={x:e.clientX,y:e.clientY,ox,oy}; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove",e=>{ if(!keo) return; const r=V/cv.getBoundingClientRect().width; ox=keo.ox+(e.clientX-keo.x)*r; oy=keo.oy+(e.clientY-keo.y)*r; lai(); });
  cv.addEventListener("pointerup",()=>keo=null); cv.addEventListener("pointercancel",()=>keo=null);
  cv.addEventListener("wheel",e=>{ e.preventDefault(); z=Math.min(4,Math.max(1,z*(e.deltaY<0?1.08:1/1.08))); sl.value=z; lai(); },{passive:false});
  sl.addEventListener("input",()=>{ z=+sl.value; lai(); });
  d.addEventListener("click",e=>{ const b=e.target.closest("[data-c]"); if(!b) return;
    if(b.dataset.c==="xoay"){ rot=(rot+90)%360; lai(); }
    else if(b.dataset.c==="huy") dong();
    else { const c=document.createElement("canvas"); c.width=c.height=RA; ve(c,RA); S.cfg.anh=c.toDataURL("image/jpeg",.85); log("Đổi ảnh doanh nghiệp"); luu(); dong(); render(); toast("Đã đổi ảnh"); } });
  d.addEventListener("cancel",e=>{ e.preventDefault(); dong(); });
  lai(); d.showModal();
}
/* ===== Nhập dữ liệu của người dùng (CSV, Excel .xlsx hoặc file sao lưu .json): NẠP THÊM vào sổ, không xóa dữ liệu cũ ===== */
// Đọc .xlsx không cần thư viện: tự tách zip, giải nén bằng DecompressionStream của trình duyệt.
async function docXlsx(buf){
  const u=new Uint8Array(buf), dv=new DataView(buf), td=new TextDecoder("utf-8");
  let e=u.length-22; while(e>=0&&dv.getUint32(e,true)!==0x06054b50) e--; if(e<0) throw new Error("File Excel bị hỏng hoặc không phải .xlsx");
  let p=dv.getUint32(e+16,true); const n=dv.getUint16(e+10,true), tep={};
  for(let i=0;i<n;i++){ const pp=dv.getUint16(p+10,true), csz=dv.getUint32(p+20,true), nl=dv.getUint16(p+28,true), xl=dv.getUint16(p+30,true), cl=dv.getUint16(p+32,true), off=dv.getUint32(p+42,true);
    tep[td.decode(u.subarray(p+46,p+46+nl))]={pp,csz,off}; p+=46+nl+xl+cl; }
  const doc=async ten=>{ const f=tep[ten]; if(!f) return null; const o=f.off+30+dv.getUint16(f.off+26,true)+dv.getUint16(f.off+28,true), d=u.subarray(o,o+f.csz);
    if(f.pp===0) return td.decode(d); if(f.pp!==8) throw new Error("Kiểu nén Excel chưa hỗ trợ");
    return await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text(); };
  const xml=s=>new DOMParser().parseFromString(s,"application/xml");
  const ss=[]; const sx=await doc("xl/sharedStrings.xml"); if(sx) xml(sx).querySelectorAll("si").forEach(si=>ss.push([...si.getElementsByTagName("t")].map(t=>t.textContent).join("")));
  let ten="xl/worksheets/sheet1.xml"; if(!tep[ten]) ten=Object.keys(tep).filter(k=>/^xl\/worksheets\/[^/]+\.xml$/.test(k)).sort()[0];
  const ws=await doc(ten); if(!ws) throw new Error("Không thấy trang tính trong file Excel");
  const cot=r=>{ let c=0; for(const ch of r.replace(/\d+/g,"")) c=c*26+ch.charCodeAt(0)-64; return c-1; };
  const rows=[]; xml(ws).querySelectorAll("sheetData row").forEach(r=>{ const a=[]; r.querySelectorAll("c").forEach(c=>{ const t=c.getAttribute("t"), v=c.getElementsByTagName("v")[0];
      let x=t==="s"?ss[+(v&&v.textContent)]:t==="inlineStr"?[...c.getElementsByTagName("t")].map(z=>z.textContent).join(""):(v?v.textContent:"");
      a[cot(c.getAttribute("r")||"A")]=x??""; });
    for(let i=0;i<a.length;i++) if(a[i]==null) a[i]=""; if(a.some(x=>String(x).trim())) rows.push(a); });
  return rows; }
const NHAP_COT={loai:["loai giao dich","loai","phan loai","nhom","category","type"],nguon:["nguon","kenh ban","kenh","hinh thuc","phuong thuc","channel"],thu:["tien thu","thu","so tien thu"],chi:["tien chi","chi","so tien chi"]};
function nhapCot(hd){ const m=timCot(hd), h=hd.map(x=>bodau(x).trim()), dung=()=>Object.values(m);
  for(const [k,ds] of Object.entries(NHAP_COT)){ if(m[k]!=null) continue; let i=-1;
    for(const d of ds){ i=h.findIndex((x,j)=>x===d&&!dung().includes(j)); if(i>=0) break; }
    if(i<0) for(const d of ds){ if(d.length<4) continue; i=h.findIndex((x,j)=>x.includes(d)&&!dung().includes(j)); if(i>=0) break; }
    if(i>=0) m[k]=i; }
  if(m.thu!=null&&m.co==null){ m.co=m.thu; } if(m.chi!=null&&m.no==null){ m.no=m.chi; }
  // "loai" lỡ bị nhận là cột số tiền/nội dung thì bỏ
  return m; }
const ngayNhap=v=>{ const s=String(v??"").trim(); if(/^\d{5}(\.\d+)?$/.test(s)){ const d=new Date(Date.UTC(1899,11,30)+Math.floor(+s)*864e5); return `${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,"0")}-${String(d.getUTCDate()).padStart(2,"0")}`; }
  return /^(\d{4}-\d{1,2}-\d{1,2}|\d{1,2}[\/\-.]\d{1,2}[\/\-.]\d{4})/.test(s)?ngayVN(s):null; };
function loaiNhap(v){ const b=bodau(v||"").trim(); if(!b) return null;
  if(/ca nhan|rieng|gia dinh|khong tinh/.test(b)) return "ca_nhan";
  if(/nhap|chi phi|^chi\b|mua|phi |phi$|luong|thue mat bang|dien|nuoc|quang cao/.test(b)) return "nhap_hang";
  if(/ban|doanh thu|^thu\b|hoan|tra hang|khach/.test(b)) return "ban_hang"; return null; }
function nguonNhap(v,mo){ const b=bodau(v||""); const san=SAN.find(z=>b.includes(z[0])||b.includes(bodau(z[1]).split(" ")[0]));
  if(san) return {nguon:"san",san:san[0]}; if(/tien mat|tai quay|\btm\b/.test(b)) return {nguon:"tien_mat",kenh:"tai_quay"};
  if(/ngan hang|chuyen khoan|\bck\b|sao ke|bank|momo|zalopay|vnpay/.test(b)||NH.some(z=>b.includes(z[0])||b.includes(bodau(z[1])))) return {nguon:"sao_ke"};
  if(/facebook|\bfb\b|zalo|insta|live|web|tiktok/.test(b)) return {nguon:"tin_nhan",kenh:doanKenh(b)};
  const sanMo=SAN.find(z=>bodau(mo).includes(z[0])); if(!b&&sanMo) return {nguon:"san",san:sanMo[0]};
  return {nguon:"tin_nhan"}; }
function themVaoSo(ds){ // ds: giao dịch đã chuẩn hóa; bỏ dòng trùng (cùng mã, hoặc cùng ngày + số tiền + nội dung)
  const khoa=t=>t.ngay+"|"+t.so_tien+"|"+bodau(t.mo_ta||"").trim(), co=new Set(S.tx.map(khoa)), ma=new Set(S.tx.filter(t=>t.ma).map(t=>t.ma));
  const kq={da_ghi:0,cho_duyet:0,bo_qua:0,trung:0,trung_lap:0};
  for(const g of ds){ if((g.ma&&ma.has(g.ma))||co.has(khoa(g))){ kq.trung_lap++; continue; }
    g.id=S.nextId++; S.tx.push(g); co.add(khoa(g)); if(g.ma) ma.add(g.ma); kq[g.tt]=(kq[g.tt]||0)+1; }
  return kq; }
function nhapBang(rows,tenF){
  let hi=rows.findIndex(r=>{ const m=nhapCot(r.map(String)); return m.ngay!=null&&(m.tien!=null||m.co!=null||m.no!=null); });
  if(hi<0) return {loi:"Không tìm thấy cột Ngày và Số tiền (hoặc Thu/Chi). Hãy tải file mẫu để xem cách đặt tên cột."};
  const m=nhapCot(rows[hi].map(String)), ds=[]; let loiNgay=0;
  for(const r of rows.slice(hi+1)){ const ng=ngayNhap(r[m.ngay]); let x=0, chi=false;
    if(m.co!=null||m.no!=null){ const c=soVN(r[m.co]), n=soVN(r[m.no]); if(c) x=c; else if(n){ x=Math.abs(n); chi=true; } }
    else x=soVN(r[m.tien]);
    if(!x) continue; if(m.co==null&&m.no==null&&x<0&&!loaiNhap(r[m.loai])){ x=-x; chi=true; } if(!ng){ loiNgay++; continue; }
    const mo=String(r[m.mota]??"").trim()||"(không có nội dung)", lk=loaiNhap(r[m.loai]), src=nguonNhap(r[m.nguon],mo);
    let loai, tc, st=x;
    if(lk){ loai=lk; tc=1; } else if(LA_HOAN(mo)){ loai="ban_hang"; tc=.9; } else if(chi){ loai="nhap_hang"; tc=.9; } else { [loai,tc]=phanLoai(mo); if(src.nguon==="san"&&loai==="khac"){ loai="ban_hang"; tc=.95; } }
    if(loai==="nhap_hang"||loai==="ca_nhan") st=Math.abs(x); else if(chi||LA_HOAN(mo)) st=-Math.abs(x);
    if(loai==="ban_hang"&&LA_HOAN(mo)) st=-Math.abs(x);
    const g={ngay:ng,so_tien:Math.round(st),loai,nguon:src.nguon,mo_ta:mo.slice(0,200),phi:Math.abs(soVN(r[m.phi]))*(st<0?-1:1),thue:Math.abs(soVN(r[m.thue]))*(st<0?-1:1),tc,
      tt:loai!=="khac"&&tc>=NGUONG_TU_GHI?"da_ghi":"cho_duyet"};
    if(src.san){ g.san=src.san; if(loai==="ban_hang"&&!g.thue) g.thue=Math.round(st*THUE_SAN); }
    if(src.kenh) g.kenh=src.kenh;
    if(m.ma!=null&&String(r[m.ma]??"").trim()) g.ma="nhap:"+String(r[m.ma]).trim();
    ds.push(g); }
  if(!ds.length) return {loi:loiNgay?"Các dòng có số tiền nhưng ngày không đọc được. Ghi ngày dạng 25/11/2026.":"Không đọc được dòng nào có số tiền."};
  const kq=themVaoSo(ds); return {kq,loiNgay,n:ds.length}; }
function nhapJson(d){ if(d.ban!=="sosach-v1"||!d.S||!Array.isArray(d.S.tx)) return {loi:"File .json không phải file sao lưu của Sổ Sách AI."};
  const ds=d.S.tx.filter(t=>t&&t.ngay&&typeof t.so_tien==="number").map(t=>{ const g={...t}; delete g.id; delete g.trung; return g; });
  // giữ đối soát: id cũ của giao dịch gốc bị trùng không còn đúng, nên khoản "trùng" chuyển về chờ duyệt
  ds.forEach(g=>{ if(g.tt==="trung") g.tt="cho_duyet"; });
  if(!S.cfg.ten&&d.S.cfg&&d.S.cfg.ten) S.cfg.ten=d.S.cfg.ten;
  for(const k of ["dia_chi","mst","dai_dien"]) if(!S.cfg[k]&&d.S.cfg&&d.S.cfg[k]) S.cfg[k]=d.S.cfg[k];
  const kq=themVaoSo(ds); return {kq,n:ds.length}; }
async function nhapFileCuaToi(f){
  const ten=f.name||"file", duoi=(ten.split(".").pop()||"").toLowerCase(); let kq;
  try{
    if(duoi==="json") kq=nhapJson(JSON.parse(await f.text()));
    else if(duoi==="xlsx") kq=nhapBang(await docXlsx(await f.arrayBuffer()),ten);
    else if(duoi==="xls") kq={loi:"File .xls đời cũ chưa đọc được. Trong Excel chọn Lưu thành .xlsx hoặc .csv rồi nhập lại."};
    else kq=nhapBang(tachCSV((await f.text()).replace(/^﻿/,"")),ten);
  }catch(e){ console.warn(e); kq={loi:"Không đọc được file: "+(e.message||e)}; }
  if(kq.loi){ toast(kq.loi,5000); return; }
  const k=kq.kq, them=k.da_ghi+k.cho_duyet+(k.bo_qua||0);
  log("Nhập dữ liệu từ file",{file:ten,so_gd:them,tu_ghi:k.da_ghi,cho_duyet:k.cho_duyet,bo_trung:k.trung_lap}); luu(); render();
  toast(`Đã nhập ${them} giao dịch từ ${ten}: ${k.da_ghi} tự ghi sổ, ${k.cho_duyet} chờ bạn duyệt`+(k.trung_lap?`, bỏ ${k.trung_lap} dòng đã có`:"")+(kq.loiNgay?`, ${kq.loiNgay} dòng sai ngày`:"")+".",6000); }
function taiMauNhap(){ const r=[["Ngày","Nội dung","Số tiền","Loại","Nguồn","Phí sàn","Thuế khấu trừ","Mã giao dịch"],
  ["05/11/2026","Bán 2 áo thun cho khách quen","330000","Bán hàng","Tiền mặt","","",""],
  ["05/11/2026","Khách CK đơn váy công sở","389000","Bán hàng","Ngân hàng","","","FT001"],
  ["06/11/2026","Đơn Shopee 260611ABC","558000","Bán hàng","Shopee","61380","8370","260611ABC"],
  ["07/11/2026","Nhập hàng chợ Tân Bình","12500000","Chi phí","Ngân hàng","","",""],
  ["08/11/2026","Mẹ gửi tiền","2000000","Cá nhân","Ngân hàng","","",""],
  ["09/11/2026","Hoàn tiền đơn trả hàng","-165000","Bán hàng","TikTok Shop","","",""]];
  taiFile("mau-nhap-du-lieu-so-sach-ai.csv","﻿"+r.map(x=>x.map(csvO).join(",")).join("\r\n"),"text/csv"); }
window.addEventListener("hashchange",render);
document.getElementById("root").innerHTML='<div class="boot"><span class="spin"></span>Đang mở Sổ Sách AI…</div>';
(async()=>{ try{ ME=await AUTH.init(); if(ME) await napPhien(); }catch(e){ console.error(e); ME=null; AV.loi=e.message; } render(); if(AV.loi) bao(esc(AV.loi)); })();

document.addEventListener("click",e=>{ const g=e.target.closest&&e.target.closest("[data-pgoiy],[data-gdtheme],[data-gdmau],[data-gdpet],[data-gdfs],[data-lv]"); if(!g) return;
  if(g.dataset.lv){ const lv=LINH_VAT.find(x=>x[0]===g.dataset.lv); if(!lv||!S) return; S.cfg.lv=lv[0]; log("Đổi linh vật",{linh_vat:lv[1]}); luu(); render(); petFx("vaytay",2600,`Tadaa! Mình là ${esc(lv[1].toLowerCase())} nè. Vẫn là Bé Sổ của bạn nha!`); return; }
  if(g.dataset.pgoiy){ hoiBeSo(g.dataset.pgoiy); return; }
  if(g.dataset.gdtheme){ GD.theme=g.dataset.gdtheme; luuGD(); render(); return; }
  if(g.dataset.gdmau){ GD.mau=g.dataset.gdmau; luuGD(); render(); return; }
  if(g.dataset.gdpet){ GD.pet=g.dataset.gdpet==="true"; luuGD(); render(); toast(GD.pet?"Đã bật linh vật":"Đã tắt linh vật"); return; }
  if(g.dataset.gdfs){ const B=[.9,1,1.12,1.25,1.4]; let v=g.dataset.gdfs; if(v==="+"||v==="-"){ let i=B.indexOf(GD.fs); if(i<0) i=1; i=Math.min(B.length-1,Math.max(0,i+(v==="+"?1:-1))); GD.fs=B[i]; } else GD.fs=+v; luuGD(); render(); } });
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change",()=>{ if(GD.theme==="auto"&&typeof render==="function") try{ render(); }catch(_){} });
