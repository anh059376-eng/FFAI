# patch12.py · Bảng màu theo 2 mã nhóm chọn. Áp SAU patch11. Chỉ thêm CSS.  Dùng: python3 patch12.py app.js app.css
#   #BDE0FE: nền loang pastel (sáng); bản tối dùng cùng sắc xanh nhưng trầm xuống.
#   #2667FF: CHỈ dành cho nút bấm (cả sáng lẫn tối, chữ trắng trên nút).
import sys
css_p = sys.argv[2]
CSS = r'''
/* ===== Bảng màu FFAI: nền #BDE0FE, nút #2667FF ===== */
:root{--nut:#2667FF;--nut-2:#4D82FF;--nut-bong:rgba(38,103,255,.45);
  --bg:#EEF7FF;--blob1:#BDE0FE;--blob2:#D7ECFE;--blob3:#A9D4FC;--blob4:#CBE6FE;
  --brand:#1F57D6;--brand-2:#9CCBFA;--brand-soft:rgba(189,224,254,.55);--on-brand:#FFFFFF;
  --vio:#1F57D6;--vio-bg:rgba(189,224,254,.6);--c1:#5A9BE6;
  --shadow:0 20px 50px -24px rgba(40,90,160,.28),0 2px 6px rgba(40,90,160,.06)}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--nut:#2667FF;--nut-2:#4D82FF;--nut-bong:rgba(38,103,255,.6);
  --bg:#0B1626;--blob1:#1B3756;--blob2:#15304D;--blob3:#23466B;--blob4:#183A5E;
  --glass:rgba(22,40,64,.58);--glass-2:rgba(22,40,64,.40);--glass-hi:rgba(44,72,108,.6);
  --brand:#BDE0FE;--brand-2:#7FB6EE;--brand-soft:rgba(189,224,254,.14);--on-brand:#0B1626;
  --vio:#BDE0FE;--vio-bg:rgba(189,224,254,.14);--c1:#7FB6EE;--fg:#EAF4FE;--muted:#9FB6CF}}
:root[data-theme="dark"]{--nut:#2667FF;--nut-2:#4D82FF;--nut-bong:rgba(38,103,255,.6);
  --bg:#0B1626;--blob1:#1B3756;--blob2:#15304D;--blob3:#23466B;--blob4:#183A5E;
  --glass:rgba(22,40,64,.58);--glass-2:rgba(22,40,64,.40);--glass-hi:rgba(44,72,108,.6);
  --brand:#BDE0FE;--brand-2:#7FB6EE;--brand-soft:rgba(189,224,254,.14);--on-brand:#0B1626;
  --vio:#BDE0FE;--vio-bg:rgba(189,224,254,.14);--c1:#7FB6EE;--fg:#EAF4FE;--muted:#9FB6CF}
/* Nút bấm: luôn #2667FF, chữ trắng */
.btn.pri,.tabs button[aria-selected="true"],[data-gdtheme][aria-pressed="true"],[data-gdfs][aria-pressed="true"]{background:var(--nut);border-color:transparent;color:#fff;box-shadow:inset 0 1px 2px rgba(255,255,255,.35),0 10px 22px -12px var(--nut-bong)}
.btn.pri:hover{background:var(--nut-2)}
/* Phần còn lại theo #BDE0FE */
.msg.me{background:rgba(189,224,254,.9);color:#0B2545}
:root[data-theme="dark"] .msg.me{background:rgba(189,224,254,.16);color:var(--fg)}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]) .msg.me{background:rgba(189,224,254,.16);color:var(--fg)}}
.brand i,.hero::before,.avlon{background:linear-gradient(145deg,#BDE0FE,#7FB6EE)}
.chipq{border-color:var(--brand-2);background:var(--brand-soft)}
.chipq:hover{background:var(--nut);border-color:var(--nut);color:#fff}
.pc-av{background:#BDE0FE}
'''
open(css_p, 'a', encoding='utf-8').write(CSS)
print('OK', css_p)
