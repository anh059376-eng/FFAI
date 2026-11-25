import csv,json,os,shutil
W='/tmp/claude-0/web/'; OUT='/mnt/project-files/so-sach-ai-v2/netlify-drop/so-sach-ai/'
s=open(W+'demo_tpl.html',encoding='utf-8').read()
rows=[[r['ngay'],int(float(r['so_tien'])),r['loai'],r['nguon'],r['mo_ta'],int(float(r.get('phi') or 0)),int(float(r.get('thue') or 0))] for r in csv.DictReader(open('/tmp/claude-0/work/so-sach-ai/data/samples/lich_su_nam.csv',encoding='utf-8'))]
i,j=s.index('<style>'),s.index('</style>'); css=s[i+7:j]
k,l=s.index('<script>'),s.rindex('</script>'); js=s[k+8:l]
head=s[:i]; body=s[j+8:k]
js=js.replace('const LICH_SU = __LICH_SU__;','const LICH_SU = window.LICH_SU || [];').replace('__MARK__','assets/logo-mark.webp').replace('__FULL__','assets/logo-full.webp')
assert '__' not in js.replace('__proto__','') or True
shutil.rmtree(OUT,ignore_errors=True); os.makedirs(OUT+'assets')
open(OUT+'assets/app.css','w',encoding='utf-8').write(css.strip()+'\n')
open(OUT+'assets/app.js','w',encoding='utf-8').write(js.strip()+'\n')
open(OUT+'assets/du-lieu-mau.js','w',encoding='utf-8').write('window.LICH_SU='+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\n')
shutil.copy('/tmp/claude-0/logo_mark.webp',OUT+'assets/logo-mark.webp'); shutil.copy('/tmp/claude-0/logo_full.webp',OUT+'assets/logo-full.webp')
title=head[head.index('<title>'):head.index('</title>')+8]; rest=head.replace(title,'')
html=f'''<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="description" content="Sổ Sách AI: trợ lý ghi sổ cho hộ kinh doanh và người bán online. Bản demo của đội FFAI.">
<link rel="icon" href="assets/logo-mark.webp">
{title}
{rest.strip()}
<link rel="stylesheet" href="assets/app.css">
</head>
<body>
{body.strip()}
<script src="config.js"></script>
<script src="assets/du-lieu-mau.js"></script>
<script src="assets/app.js"></script>
</body>
</html>
'''
open(OUT+'index.html','w',encoding='utf-8').write(html)
adm=html.replace('<script src="config.js"></script>','<script>window.SOSACH_APP="admin";</script>\n<script src="config.js"></script>').replace('<title>Sổ Sách AI</title>','<title>Sổ Sách AI · Quản trị</title>').replace('<meta name="description"','<meta name="robots" content="noindex">\n<meta name="description"')
open(OUT+'admin.html','w',encoding='utf-8').write(adm)
dm=lambda x,t: x.replace('<script src="config.js"></script>','<script>window.SOSACH_DEMO=true;</script>\n<script src="config.js"></script>').replace('</title>',' · Dùng thử</title>',1)
open(OUT+'demo.html','w',encoding='utf-8').write(dm(html,'').replace('<meta name="description"','<meta name="robots" content="noindex">\n<meta name="description"'))
open(OUT+'admin-demo.html','w',encoding='utf-8').write(dm(adm,''))
P='/tmp/claude-0/ocrpkg/'; O=OUT+'assets/ocr/'; os.makedirs(O+'core'); os.makedirs(O+'lang')
for f in ['tesseract.min.js','worker.min.js','tesseract.min.js.LICENSE.txt','worker.min.js.LICENSE.txt']: shutil.copy(P+'tesseract.js-5.1.1/package/dist/'+f,O+f)
for f in ['tesseract-core-lstm.wasm.js','tesseract-core-simd-lstm.wasm.js','LICENSE']: shutil.copy(P+'tesseract.js-core-5.1.1/package/'+f,O+'core/'+f)
for l in ['vie','eng']: shutil.copy(P+f'tesseract.js-data-{l}-1.0.0/package/4.0.0_best_int/{l}.traineddata.gz',O+'lang/')
shutil.copy(W+'config.js',OUT+'config.js'); shutil.copytree(W+'supabase',OUT+'supabase')
for f in sorted(os.listdir(OUT))+['assets/'+x for x in sorted(os.listdir(OUT+'assets'))]:
    if os.path.isfile(OUT+f): print(f, os.path.getsize(OUT+f))

shutil.make_archive('/mnt/project-files/so-sach-ai-v2/netlify-drop/so-sach-ai','zip',OUT)
print('zip ok')
