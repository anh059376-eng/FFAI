# patch13.py · Bản dùng thử tự nạp sẵn 6 văn bản pháp lý (thư mục van-ban-phap-ly) khi kho văn bản còn trống.
# Áp SAU patch12.  Dùng: python3 patch13.py app.js app.css <thư mục văn bản>
import sys, os, json
p, css_p, d = sys.argv[1], sys.argv[2], sys.argv[3]
s = open(p, encoding='utf-8').read()
def R(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, f'{p}: tìm thấy {c} lần (cần {n}): {a[:90]!r}'
    s = s.replace(a, b)
ds = [{"ten": f[:-4], "text": open(os.path.join(d, f), encoding='utf-8').read().strip()} for f in sorted(os.listdir(d)) if f.endswith('.txt')]
assert ds, 'không có văn bản'
R('''function moiHT(){ return {tk:JSON.parse(JSON.stringify(TK_MD)),legal:[],log:[]}; }''',
  '''const LUAT_MD=''' + json.dumps(ds, ensure_ascii=False) + ''';
function moiHT(){ return {tk:JSON.parse(JSON.stringify(TK_MD)),legal:LA_DEMO?JSON.parse(JSON.stringify(LUAT_MD)):[],log:[]}; }''')
R('''HT.legal=HT.legal||[];''', '''HT.legal=HT.legal||[]; if(LA_DEMO&&!HT.legal.length) HT.legal=JSON.parse(JSON.stringify(LUAT_MD));''')
open(p, 'w', encoding='utf-8').write(s)
print('OK', p, len(ds), 'văn bản')
