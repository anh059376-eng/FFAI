p='/tmp/claude-0/web/demo_tpl.html'
s=open(p,encoding='utf-8').read()
def R(a,b):
    global s
    if a not in s: raise SystemExit("MISSING: "+a[:90])
    s=s.replace(a,b,1)
KN=open('/tmp/claude-0/web/parts/kn.js',encoding='utf-8').read()
R('// ===== Trang =====', KN+'\n// ===== Trang =====')
# icon bank
R('const ICONS={','const ICONS={\n bank:`<path d="M6 18 24 7l18 11z" fill="${G.v}"/><rect x="7" y="18" width="34" height="4" rx="2" fill="${G.v}"/><rect x="11" y="23" width="5" height="12" rx="2" fill="${G.c}"/><rect x="21.5" y="23" width="5" height="12" rx="2" fill="${G.c}"/><rect x="32" y="23" width="5" height="12" rx="2" fill="${G.c}"/><rect x="6" y="35" width="36" height="6" rx="3" fill="${G.b}"/><circle cx="24" cy="14" r="2.6" fill="${G.y}"/>`,')
# nav + render map
R('["giao-dich","receipt","Tất cả giao dịch","Sổ sách"]','["ket-noi","bank","Ngân hàng & sàn","Sổ sách"],["giao-dich","receipt","Tất cả giao dịch","Sổ sách"]')
R('"nhac-viec":pNhac,','"nhac-viec":pNhac,"ket-noi":pKetNoi,')
# state
R('hoi:[],legal:[],heso:1};}','hoi:[],legal:[],heso:1,kn:{},dongbo:[]};}')
# diacritic-insensitive classification
R('function phanLoai(v){ const t=v.toLowerCase();\n  for(const l of ["ca_nhan","nhap_hang","ban_hang"]) if((S.tk[l]||[]).some(k=>k&&t.includes(k))) return [l,.85];',
  'function phanLoai(v){ const t=v.toLowerCase(), tb=bodau(v);\n  for(const l of ["ca_nhan","nhap_hang","ban_hang"]) if((S.tk[l]||[]).some(k=>k&&(t.includes(k)||tb.includes(bodau(k))))) return [l,.85];')
R('"thanh toán đơn","tiền hàng","cod"]','"thanh toán đơn","tiền hàng","cod","chuyen tien don","don hang"]')
# ttPill for payout
R('function ttPill(t){ return ','function ttPill(t){ if(t.ds) return pill("Tiền sàn về, đã đối soát","p-info"); return ')
# CSS
R('/* ===== Icon 3D, KPI','''.mono{display:grid;place-items:center;flex:none;border-radius:30%;color:#fff;font-weight:800;letter-spacing:-.02em;background:linear-gradient(145deg,color-mix(in srgb,var(--mc) 70%,#fff),var(--mc));box-shadow:inset 0 2px 3px rgba(255,255,255,.45),0 8px 16px -8px var(--mc)}
.kn{transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s,outline-color .3s;outline:2px solid transparent}.kn.on{background:linear-gradient(160deg,var(--glass-hi),var(--glass))}.kn.sel{outline-color:var(--c1)}
.kn .mono{transition:transform .45s cubic-bezier(.34,1.56,.64,1)}.kn:hover .mono{transform:rotate(-8deg) scale(1.08)}
.knnote{background:linear-gradient(150deg,rgba(245,196,81,.18),var(--glass))}
.knbox{animation:rise .5s cubic-bezier(.2,.8,.2,1) both}
.btn.sm{padding:6px 12px;font-size:.82rem}
/* ===== Icon 3D, KPI''')
open(p,'w',encoding='utf-8').write(s); print("ok")
