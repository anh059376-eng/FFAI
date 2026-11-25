# patch15.py · Chọn linh vật trong Cài đặt (khủng long mặc định, kỳ lân hồng, cá heo, gấu koala, bé mũ len, bé đồ khủng long). Thêm trạng thái "buon" khi hỏi đáp lỗi.
# Áp SAU patch14.  Dùng: python3 patch15.py app.js app.css
# Thêm linh vật mới: tạo thư mục assets/<mã>/ đủ 13 ảnh trạng thái (ngoi dung dibo chay vaytay nhay vui ngac tomo xoay gian ngu buon .webp)
# rồi thêm một dòng vào LINH_VAT.
import sys
p, css_p = sys.argv[1], sys.argv[2]
s = open(p, encoding='utf-8').read()
def R(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, f'{p}: tìm thấy {c} lần (cần {n}): {a[:90]!r}'
    s = s.replace(a, b)

R('const DINO=n=>`<img src="assets/dino/${n}.webp" alt="" draggable="false">`;',
  '''const LINH_VAT=[["dino","Khủng long","Bé Sổ mặc định, hiền lành"],["kylan","Kỳ lân hồng","Vui nhộn, hay làm nũng"],["caheo","Cá heo thủy thủ","Lanh lợi, mê biển cả"],["koala","Gấu koala","Hiền lành, hay e thẹn"],["mulen","Bé mũ len","Lém lỉnh, hay gãi đầu"],["bekl","Bé đồ khủng long","Tinh nghịch, hay thả tim"]];
const LV=()=>{ const k=(typeof S!=="undefined"&&S&&S.cfg&&S.cfg.lv)||"dino"; return LINH_VAT.some(x=>x[0]===k)?k:"dino"; };
const DINO=n=>`<img src="assets/${LV()}/${n}.webp" alt="" draggable="false">`;''')
R('if(im) im.src="assets/dino/chay.webp";', 'if(im) im.src=`assets/${LV()}/chay.webp`;')
R('''  }catch(err){ console.warn("Bé Sổ hỏi đáp lỗi:",err); tl=hdDuPhong(cau); }''',
  '''  }catch(err){ console.warn("Bé Sổ hỏi đáp lỗi:",err); tl=hdDuPhong(cau); var loiHD=true; }''')
R('''  petFx("vui",1600); }''', '''  petFx(typeof loiHD!=="undefined"&&loiHD?"buon":"vui",loiHD?2600:1600); }''')
R('''   muc("mat-khau","shield"''', '''   muc("linh-vat","user","Linh vật",esc((LINH_VAT.find(x=>x[0]===LV())||[])[1]||""),`<p class="sub" style="margin:0 0 10px">Chọn bạn đồng hành ở góc màn hình. Tên trợ lý vẫn là Bé Sổ.</p><div class="lvds">${LINH_VAT.map(([k,t,m])=>`<button class="lvchon" data-lv="${k}" aria-pressed="${LV()===k}"><img src="assets/${k}/vaytay.webp" alt="" loading="lazy"><b>${esc(t)}</b><small>${esc(m)}</small>${LV()===k?`<span class="pill p-ok">Đang dùng</span>`:""}</button>`).join("")}</div><p class="sub" style="font-size:.8rem;margin-top:10px">Lựa chọn được lưu cùng tài khoản. Nhóm sẽ bổ sung thêm linh vật.</p>`)+
   muc("mat-khau","shield"''')
R('''e.target.closest("[data-pgoiy],[data-gdtheme],[data-gdfs]"); if(!g) return;''',
  '''e.target.closest("[data-pgoiy],[data-gdtheme],[data-gdfs],[data-lv]"); if(!g) return;
  if(g.dataset.lv){ const lv=LINH_VAT.find(x=>x[0]===g.dataset.lv); if(!lv||!S) return; S.cfg.lv=lv[0]; log("Đổi linh vật",{linh_vat:lv[1]}); luu(); render(); petFx("vaytay",2600,`Tadaa! Mình là ${esc(lv[1].toLowerCase())} nè. Vẫn là Bé Sổ của bạn nha!`); return; }''')
open(p, 'w', encoding='utf-8').write(s)

c = open(css_p, encoding='utf-8').read()
c += '''
/* patch15: chọn linh vật */
#petfab.a-buon img{animation:dTho 3.6s ease-in-out infinite}
.lvds{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
@media (max-width:560px){.lvds{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.lvchon{padding:10px 4px;min-width:0}.lvchon .pill{font-size:.68rem;padding:2px 6px}.lvchon img{width:64px;height:64px}.lvchon b{font-size:.86rem}.lvchon small{display:none}}
.lvchon{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 10px;border-radius:16px;border:1.5px solid var(--hair);background:color-mix(in srgb,var(--brand) 6%,transparent);color:var(--fg);font:inherit;cursor:pointer;text-align:center;transition:transform .15s,border-color .15s}
.lvchon:hover{transform:translateY(-2px)}
.lvchon[aria-pressed=true]{border-color:var(--nut);background:color-mix(in srgb,var(--nut) 12%,transparent)}
.lvchon img{width:84px;height:84px;object-fit:contain}
.lvchon small{color:var(--muted);font-size:.78rem}
.lvchon .pill{margin-top:4px}
'''
open(css_p, 'w', encoding='utf-8').write(c)
print('OK patch15')
