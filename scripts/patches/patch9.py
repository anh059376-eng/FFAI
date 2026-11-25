# patch9.py · Thay Bé Sổ pixel bằng khủng long của nhóm (ảnh assets/dino/*.webp). Áp SAU patch8.
# Tư thế: ngoi (chờ), dibo (đi vào), vaytay (chào), chay (đang kéo), xoay (đang đọc), vui (ghi xong),
#         tomo (đang hỏi), gian (bị chọc liên tục), ngac (vừa tỉnh), ngu (để yên 60 giây), dung (ảnh đại diện).
import sys
p, css_p = sys.argv[1], sys.argv[2]
s = open(p, encoding='utf-8').read()
def R(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, f'{p}: tìm thấy {c} lần (cần {n}): {a[:90]!r}'
    s = s.replace(a, b)

R('''let PETPOS=null, PET_MO=false;''', '''let PETPOS=null, PET_MO=false, PET_FX="", PET_FX_DEN=0, PET_VAO=false, PET_HD=Date.now(), PET_CHOC=[];
const DINO=n=>`<img src="assets/dino/${n}.webp" alt="" draggable="false">`;
function petAnh(){ const now=Date.now(), f=document.getElementById("petfab");
  if(f&&f.classList.contains("keo")) return "chay";
  if(PET_FX&&now<PET_FX_DEN) return PET_FX;
  if(DANG_DOC) return "xoay";
  if(PET.tt==="vui"&&now<(PET.tipDen||0)) return "vui";
  if(PET.tt==="hoi"&&cho().length) return "tomo";
  if(now-PET_HD>60000&&!PET_MO) return "ngu";
  return "ngoi"; }
function petFx(anh,ms,loi){ PET_FX=anh; PET_FX_DEN=Date.now()+ms; if(loi){ PET.msg=loi; PET.tipDen=Date.now()+ms; } petRender(); setTimeout(petRender,ms+60); }
function petChao(){ const ten=(S&&S.cfg&&S.cfg.ten)||(ME&&ME.ten_ho)||"bạn"; PET_VAO=true; PET_FX="dibo"; PET_FX_DEN=Date.now()+1600;
  setTimeout(()=>{ PET_VAO=false; petFx("vaytay",4200,`Chào <b>${esc(ten)}</b>! Hôm nay bán gì, chi gì cứ nhắn mình nha.`); },1600); }
function petChoc(){ const now=Date.now(); PET_CHOC=PET_CHOC.filter(t=>now-t<2200); PET_CHOC.push(now);
  if(PET_CHOC.length>=3){ PET_CHOC=[]; petFx("gian",2800,["Hứ! Đừng chọc mình nữa mà…","Ê! Nhột quá đó nha!","Chọc nữa là mình giận thật á!"][Math.floor(Math.random()*3)]); return true; }
  return false; }
document.addEventListener("pointermove",()=>{ const ngu=Date.now()-PET_HD>60000; PET_HD=Date.now(); if(ngu&&document.getElementById("petfab")) petFx("ngac",1400,"Ơ, bạn quay lại rồi!"); },{passive:true});
setInterval(()=>{ const f=document.getElementById("petfab"); if(f&&Date.now()-PET_HD>60000&&!f.classList.contains("a-ngu")) petRender(); },15000);''')

# Kéo: đổi sang dáng chạy, quay mặt theo hướng kéo
R('''    if(!d.keo){ d.keo=true; el.classList.add("keo"); } PETPOS={x:d.ox+dx,y:d.oy+dy};''',
  '''    if(!d.keo){ d.keo=true; el.classList.add("keo"); el.className=el.className.replace(/\\ba-\\w+/,"a-chay"); const im=el.querySelector("img"); if(im) im.src="assets/dino/chay.webp"; }
    if(Math.abs(e.movementX||0)>0) el.style.setProperty("--lat",(e.movementX<0)?-1:1); PETPOS={x:d.ox+dx,y:d.oy+dy};''')
R('''    if(keo){ PETPOS=petViTri(); try{ localStorage.setItem("sosach_pet",JSON.stringify(PETPOS)); }catch(_){} } else moPet(!PET_MO); });''',
  '''    if(keo){ PETPOS=petViTri(); try{ localStorage.setItem("sosach_pet",JSON.stringify(PETPOS)); }catch(_){} el.style.removeProperty("--lat"); petRender(); }
    else if(!petChoc()) moPet(!PET_MO); });''')

# Tạo Bé Sổ lần đầu: đi vào và vẫy chào
R('''document.body.appendChild(fab); ganKeo(fab); }''', '''document.body.appendChild(fab); ganKeo(fab); petChao(); }''')
R('''  fab.className=(DANG_DOC?"nghi":PET.tt||"cho")+(fab.classList.contains("keo")?" keo":"")+(PET_MO?" mo":"");''',
  '''  const anh=petAnh(); fab.className="a-"+anh+(fab.classList.contains("keo")?" keo":"")+(PET_MO?" mo":"")+(PET_VAO?" vao":"");''')
R('''  fab.innerHTML=pxSvg()+(n?''', '''  fab.innerHTML=DINO(anh)+(n?''')
R('''<span class="pc-av">${pxSvg()}</span>''', '''<span class="pc-av">${DINO("dung")}</span>''')
# Duyệt xong một khoản trong chat: Bé Sổ vui
R('''if(tt==="da_ghi") { PET.tt="vui"; PET.msg=""; }''', '''if(tt==="da_ghi") { PET.tt="vui"; PET.msg=""; PET_FX="vui"; PET_FX_DEN=Date.now()+1800; setTimeout(petRender,1900); }''')
R('''S.chat.push({me:false,t:`Đã ghi khoản ${tien(t.so_tien)} là <b>${esc(r.ten)}</b>.`}); PET.tt="vui";''',
  '''S.chat.push({me:false,t:`Đã ghi khoản ${tien(t.so_tien)} là <b>${esc(r.ten)}</b>.`}); PET.tt="vui"; PET_FX="vui"; PET_FX_DEN=Date.now()+1800; setTimeout(petRender,1900);''')
R('''fab.setAttribute("aria-label","Bé Sổ: kéo để di chuyển, bấm để chat nhanh");''',
  '''fab.setAttribute("aria-label","Bé Sổ: kéo để di chuyển, bấm để chat nhanh, chọc liên tục là giận");''')
R('w-96),y:Math.min(Math.max(p.y,4),h-86)', 'w-108),y:Math.min(Math.max(p.y,4),h-108)')
open(p, 'w', encoding='utf-8').write(s)

CSS = r'''
/* ===== Bé Sổ khủng long ===== */
#petfab{width:104px;height:104px;filter:drop-shadow(0 10px 12px rgba(40,90,60,.25))}
#petfab img{width:100%;height:100%;object-fit:contain;display:block;pointer-events:none;transform-origin:50% 100%;-webkit-user-drag:none}
#petfab.a-ngoi img{animation:dTho 3.2s ease-in-out infinite}
#petfab.a-dibo img{animation:dDi .45s ease-in-out infinite}
#petfab.a-vaytay img{animation:dVay 1s ease-in-out infinite}
#petfab.a-chay img{animation:dChay .28s ease-in-out infinite}
#petfab.a-xoay img{animation:dXoay 1.6s ease-in-out infinite}
#petfab.a-vui img{animation:dNhay .55s cubic-bezier(.34,1.56,.64,1) infinite}
#petfab.a-tomo img{animation:dNghieng 2.4s ease-in-out infinite}
#petfab.a-gian img{animation:dRung .11s linear infinite}
#petfab.a-ngac img{animation:dGiat .5s cubic-bezier(.34,1.56,.64,1) 1}
#petfab.a-ngu img{animation:dNgu 3.8s ease-in-out infinite}
#petfab.vao{animation:dVao 1.6s cubic-bezier(.2,.8,.3,1) both}
@keyframes dTho{0%,100%{transform:scale(1,1)}50%{transform:scale(1.035,.965)}}
@keyframes dDi{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-5px) rotate(3deg)}}
@keyframes dVay{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(5deg) translateY(-3px)}}
@keyframes dChay{0%,100%{transform:scaleX(var(--lat,1)) translateY(0) rotate(-4deg)}50%{transform:scaleX(var(--lat,1)) translateY(-7px) rotate(4deg)}}
@keyframes dXoay{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
@keyframes dNhay{0%,100%{transform:translateY(0) scale(1)}40%{transform:translateY(-14px) scale(1.04,.96)}}
@keyframes dNghieng{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(4deg)}}
@keyframes dRung{0%,100%{transform:translateX(0)}25%{transform:translateX(-3px) rotate(-2deg)}75%{transform:translateX(3px) rotate(2deg)}}
@keyframes dGiat{0%{transform:scale(.9)}60%{transform:scale(1.12) translateY(-8px)}100%{transform:scale(1)}}
@keyframes dNgu{0%,100%{transform:scale(1,1)}50%{transform:scale(1.05,.95)}}
@keyframes dVao{0%{transform:translateX(260px);opacity:0}15%{opacity:1}100%{transform:none;opacity:1}}
#petfab .pbadge{top:4px;right:6px}
.pc-av{width:38px;height:38px;flex:0 0 38px;border-radius:12px;overflow:hidden;background:#E3F6E8}
.pc-av img{width:100%;height:100%;object-fit:cover;object-position:50% 12%}
@media (max-width:640px){#petfab{width:80px;height:80px}}
@media (prefers-reduced-motion:reduce){#petfab,#petfab img{animation:none!important}}
'''
open(css_p, 'a', encoding='utf-8').write(CSS)
print('OK', p)
