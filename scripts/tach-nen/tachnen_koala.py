# Tách nền xám 10 ảnh koala -> assets/koala/<trạng thái>.webp (256x256, nhân vật đứng đáy)
# Nền xám nhạt gần màu thân nên dùng mô hình rembg birefnet-general-lite (isnet-general-use làm hỏng ảnh tim), rồi lấp lỗ nếu có.
# Cần: pip install rembg (tự tải mô hình ~224MB lần đầu).  Dùng: python3 tachnen_koala.py <thư mục ra>
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from rembg import remove, new_session
U = '/mnt/user-data/uploads/hearth/'
GOC = {  # 10 ảnh gấu koala người dùng gửi 23/11/2026
  'vay': '720df8b8-1d17-41e3-84de-c3122d94cebe', 'nhayTay': 'bd409266-cc2e-4c98-83ea-38fc1dbd4535',
  'nhay': 'fa4c7d2d-4de8-4a10-9d4d-c9225b271eac', 'then': '5ca5b38d-1487-4042-ae12-4ee8dc28cc1a',
  'ngac': 'ac86571f-ffe7-48ad-947a-d217b2d18296', 'khoc': '8aff67d3-e0a5-4e70-954b-0b6c4c593bf8',
  'gian': '23c095d2-cb92-4934-af5e-c916c405ec9a', 'ngap': '20277dd4-06f5-4b88-ace6-9d0f1159706a',
  'hoi': '507b60b8-cc15-4125-a913-b044be063e05', 'tim': 'bf4ce281-e4ee-42b6-80e9-f2e11d3534c5'}
TT = {'ngoi': 'then', 'dung': 'then', 'dibo': 'tim', 'chay': 'nhay',
      'vaytay': 'vay', 'nhay': 'nhay', 'vui': 'nhayTay',
      'ngac': 'ngac', 'tomo': 'hoi', 'xoay': 'hoi', 'gian': 'gian', 'ngu': 'ngap', 'buon': 'khoc'}
out = sys.argv[1]
ss = new_session('birefnet-general-lite')
anh = {}
for k, d in GOC.items():
    im = Image.open(f'{U}{d}/{d}.png').convert('RGB')
    al = np.asarray(remove(im, session=ss, only_mask=True)).astype(np.uint8)
    # lấp lỗ: điểm không nối ra mép ảnh qua vùng nền thì là thân
    o = Image.fromarray(((al < 128) * 255).astype(np.uint8), 'L').copy(); W, H = o.size
    for x in range(0, W, 3):
        for y in (0, H - 1):
            if o.getpixel((x, y)) == 255: ImageDraw.floodfill(o, (x, y), 128)
    for y in range(0, H, 3):
        for x in (0, W - 1):
            if o.getpixel((x, y)) == 255: ImageDraw.floodfill(o, (x, y), 128)
    A = np.asarray(im).astype(int)
    nen = np.median(np.concatenate([A[:8].reshape(-1, 3), A[-8:].reshape(-1, 3)]), 0)
    giongNen = (np.abs(A - nen) <= 7).all(2)
    # lỗ kín: xét từng mảng; mảng gần như toàn màu nền là khe giữa tay chân (giữ trong suốt), còn lại là lòng tai (lấp)
    lo = np.zeros(al.shape, bool); hm = o.point(lambda v: 255 if v == 255 else 0).copy(); nhan = 1
    while True:
        ds = np.argwhere(np.asarray(hm) == 255)
        if not len(ds) or nhan > 250: break
        y, x = ds[0]; ImageDraw.floodfill(hm, (int(x), int(y)), nhan)
        m = np.asarray(hm) == nhan
        if giongNen[m].mean() < .8: lo |= m
        nhan += 1
    al = np.where(giongNen & (al < 200) & ~lo, 0, al)  # vùng màu nền mô hình để nửa trong suốt -> bỏ hẳn
    mau = (A.max(2) - A.min(2)) > 60  # chi tiết màu (Zzz, tim, dấu hỏi) mô hình có thể bỏ sót
    mau = np.asarray(Image.fromarray((mau * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3))) > 0
    al = np.where(lo | mau, 255, al).astype(np.uint8)
    a2 = Image.fromarray(al, 'L')
    rgba = im.copy(); rgba.putalpha(a2)
    rgba = rgba.crop(a2.point(lambda v: 255 if v > 40 else 0).getbbox())
    s = max(rgba.size); c = Image.new('RGBA', (s, s), (0, 0, 0, 0)); c.paste(rgba, ((s - rgba.size[0]) // 2, s - rgba.size[1]), rgba)
    anh[k] = c.resize((256, 256), Image.LANCZOS)
    print(k, 'lỗ đã lấp:', int(lo.sum()))
for t, k in TT.items():
    anh[k].save(f'{out}/{t}.webp', 'WEBP', quality=86, method=6)
print('OK', len(TT), 'trạng thái')
