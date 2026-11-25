import csv,json
W='/tmp/claude-0/web/'
s=open(W+'demo_tpl.html',encoding='utf-8').read()
rows=[[r['ngay'],int(float(r['so_tien'])),r['loai'],r['nguon'],r['mo_ta'],int(float(r.get('phi') or 0)),int(float(r.get('thue') or 0))] for r in csv.DictReader(open('/tmp/claude-0/work/so-sach-ai/data/samples/lich_su_nam.csv',encoding='utf-8'))]
s=s.replace('__LICH_SU__',json.dumps(rows,ensure_ascii=False))
s=s.replace('__MARK__','data:image/png;base64,'+open(W+'logo_mark.b64').read().strip()).replace('__FULL__','data:image/png;base64,'+open(W+'logo_full.b64').read().strip())
open(W+'so-sach-ai-demo.html','w',encoding='utf-8').write(s)
open(W+'local.html','w',encoding='utf-8').write('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0">'+s+'</body></html>')
print(len(s),len(rows))
# Trang quản trị: cùng mã, khác cờ APP
adm=s.replace('<script>\nconst LICH_SU','<script>window.SOSACH_APP="admin";</script>\n<script>\nconst LICH_SU',1).replace('<title>Sổ Sách AI</title>','<title>Sổ Sách AI · Quản trị</title>')
assert 'SOSACH_APP="admin"' in adm
wrap=lambda x:'<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body style="margin:0">'+x+'</body></html>'
open(W+'admin.html','w',encoding='utf-8').write(wrap(adm))
import os; os.makedirs(W+'t',exist_ok=True)
open(W+'t/index.html','w',encoding='utf-8').write(wrap(s)); open(W+'t/admin.html','w',encoding='utf-8').write(wrap(adm))
print('admin',len(adm))
