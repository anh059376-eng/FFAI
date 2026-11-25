# patch16.py · Logo thật cho ngân hàng (thay huy hiệu chữ). Ảnh ở assets/nh/<mã>.png, tạo bằng logo_nh.py.
# 8 ngân hàng + 3 sàn (Shopee, TikTok, Lazada) có logo; SePay vẫn dùng huy hiệu chữ như cũ.
# Áp SAU patch15.  Dùng: python3 patch16.py app.js app.css
import sys
p, css_p = sys.argv[1], sys.argv[2]
s = open(p, encoding='utf-8').read()
a = 'function mono(k,sz=40){ const s=knSrc(k); return'
assert s.count(a) == 1, 'không thấy hàm mono'
s = s.replace(a, '''const NH_LOGO=["vcb","tcb","mb","bidv","ctg","acb","tpb","vpb","shopee","tiktok","lazada"];
function mono(k,sz=40){ if(NH_LOGO.includes(k)) return `<span class="mono mono-logo" style="width:${sz}px;height:${sz}px" aria-hidden="true"><img src="assets/nh/${k}.png" alt="" draggable="false"></span>`;
  const s=knSrc(k); return''')
open(p, 'w', encoding='utf-8').write(s)
c = open(css_p, encoding='utf-8').read()
c += '''
/* patch16: logo ngân hàng */
.mono.mono-logo{background:#fff;box-shadow:inset 0 0 0 1px rgba(15,23,42,.08),0 8px 16px -10px rgba(15,23,42,.45)}
.mono.mono-logo img{width:72%;height:72%;object-fit:contain;pointer-events:none}
'''
open(css_p, 'w', encoding='utf-8').write(c)
print('OK patch16')
