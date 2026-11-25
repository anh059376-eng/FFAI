# patch10.py · Ảnh khủng long mới (đủ chân) + bấm 1 lần: Bé Sổ hỏi; bấm 2 lần: ngạc nhiên; 3 lần: cọc. Thỉnh thoảng nháy mắt.
# Áp SAU patch9.  Dùng: python3 patch10.py app.js
import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
def R(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, f'{p}: tìm thấy {c} lần (cần {n}): {a[:90]!r}'
    s = s.replace(a, b)

R('''function petChoc(){ const now=Date.now(); PET_CHOC=PET_CHOC.filter(t=>now-t<2200); PET_CHOC.push(now);
  if(PET_CHOC.length>=3){ PET_CHOC=[]; petFx("gian",2800,["Hứ! Đừng chọc mình nữa mà…","Ê! Nhột quá đó nha!","Chọc nữa là mình giận thật á!"][Math.floor(Math.random()*3)]); return true; }
  return false; }''',
'''const HOI_NHANH=["Bạn cần mình giúp gì nè? Ghi một khoản bán, hay hỏi doanh thu hôm nay?","Hôm nay bán được gì chưa, kể mình nghe với?","Có biên lai hay hóa đơn nào cần mình đọc không?","Muốn xem còn khoản nào chờ duyệt không nè?"];
function petChoc(){ const now=Date.now(); PET_CHOC=PET_CHOC.filter(t=>now-t<2200); PET_CHOC.push(now); const n=PET_CHOC.length;
  if(n>=3){ PET_CHOC=[]; petFx("gian",3000,["Hứ! Đừng chọc mình nữa mà…","Ê! Nhột quá đó nha!","Chọc nữa là mình cọc thật á!"][Math.floor(Math.random()*3)]); return; }
  if(n===2){ petFx("ngac",900); return; }
  if(PET_MO){ moPet(false); return; }
  PET.hoiNhanh=HOI_NHANH[Math.floor(Math.random()*HOI_NHANH.length)]; moPet(true); petFx("tomo",2600); }''')
R('''    else if(!petChoc()) moPet(!PET_MO); });''', '''    else petChoc(); });''')
# Câu hỏi nhanh hiện cuối khung chat
R('''<div class="pc-body" id="pcbody">${ms||`<div class="msg"><div class="who">Bé Sổ</div>${petLoi()}</div>`}</div>''',
  '''<div class="pc-body" id="pcbody">${ms||`<div class="msg"><div class="who">Bé Sổ</div>${petLoi()}</div>`}${PET.hoiNhanh?`<div class="msg hoinhanh"><div class="who">Bé Sổ</div>${esc(PET.hoiNhanh)}</div>`:""}</div>''')
R('''function moPet(mo){ PET_MO=mo;''', '''function moPet(mo){ PET_MO=mo; if(!mo) PET.hoiNhanh="";''')
R('''tam:true}); PET.msg=""; render();''', '''tam:true}); PET.msg=""; PET.hoiNhanh=""; render();''')
# Thỉnh thoảng nháy mắt khi đang ngồi chờ
R('''setInterval(()=>{ const f=document.getElementById("petfab"); if(f&&Date.now()-PET_HD>60000&&!f.classList.contains("a-ngu")) petRender(); },15000);''',
  '''setInterval(()=>{ const f=document.getElementById("petfab"); if(!f) return; if(Date.now()-PET_HD>60000&&!f.classList.contains("a-ngu")) petRender(); else if(f.classList.contains("a-ngoi")&&!PET_MO&&Math.random()<.4) petFx("nhay",1500); },15000);''')
# Ảnh đại diện trong khung chat: dáng nháy mắt
R('''<span class="pc-av">${DINO("dung")}</span>''', '''<span class="pc-av">${DINO("nhay")}</span>''')
open(p, 'w', encoding='utf-8').write(s)
open(sys.argv[2], 'a', encoding='utf-8').write('''
#petfab.a-nhay img{animation:dGiat .5s cubic-bezier(.34,1.56,.64,1) 1}
.pc-body .msg.hoinhanh{border:1px dashed var(--brand-2)}
''')
print('OK', p)
