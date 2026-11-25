# Làm sạch 6 ảnh (bé mũ len / bé đồ khủng long) (PNG đã trong suốt nhưng rìa còn nhiều đốm màu, alpha lỗ chỗ)
# -> assets/<mã>/<trạng thái>.webp (256x256, nhân vật đứng đáy)
# Cách làm: ghép ảnh lên nền xám, cho rembg birefnet-general-lite tách lại, lấy alpha = min(alpha gốc, mặt nạ mô hình),
# rồi chỉ giữ các mảng đủ lớn (bỏ đốm lẻ).  Cần: pip install rembg.  Dùng: python3 tachnen_mulen.py <thư mục ra>
import sys, numpy as np
from PIL import Image, ImageDraw
from rembg import remove, new_session
U = '/mnt/user-data/uploads/hearth/'
GOC = {  # 6 ảnh bé mặc đồ khủng long người dùng gửi 23/11/2026 23:46
  'nhay': '7ca7ee84-1917-48d4-bdaf-236254bb0d91', 'khoc': '1f029b12-fc41-4877-91a6-ba84f3537efb',
  'gian': '4db008c7-c1eb-4efd-90be-f2b9c17e780a', 'ngac': '4017d340-4a65-4c52-901d-d5ba09d5f961',
  'ngap': 'c6a87ce6-6690-4c7d-9538-6a281fe31440', 'tim': 'c6619716-2e37-449b-9daf-434dfd0c4839'}
TT = {'ngoi': 'tim', 'dung': 'tim', 'dibo': 'nhay', 'chay': 'nhay', 'vaytay': 'nhay', 'nhay': 'nhay', 'vui': 'tim',
      'ngac': 'ngac', 'tomo': 'ngac', 'xoay': 'ngac', 'gian': 'gian', 'ngu': 'ngap', 'buon': 'khoc'}
out = sys.argv[1]
ss = new_session('birefnet-general-lite')
anh = {}
for k, d in GOC.items():
    goc = Image.open(f'{U}{d}/{d}.png').convert('RGBA')
    nen = Image.new('RGBA', goc.size, (200, 200, 205, 255)); nen.alpha_composite(goc)
    rgb = nen.convert('RGB')
    m = np.asarray(remove(rgb, session=ss, only_mask=True)).astype(int)
    al = np.minimum(np.asarray(goc)[..., 3].astype(int), m)
    al = np.where(al < 24, 0, al).astype(np.uint8)
    # bỏ đốm lẻ: gắn nhãn từng mảng, giữ mảng > 0.3% ảnh
    b = Image.fromarray(((al > 0) * 255).astype(np.uint8), 'L').copy(); W, H = b.size; giu = np.zeros(al.shape, bool); n = 1
    while n < 250:
        ds = np.argwhere(np.asarray(b) == 255)
        if not len(ds): break
        y, x = ds[0]; ImageDraw.floodfill(b, (int(x), int(y)), n); mm = np.asarray(b) == n
        if mm.sum() > W * H * .003: giu |= mm
        n += 1
    al = np.where(giu, al, 0).astype(np.uint8)
    a2 = Image.fromarray(al, 'L'); rgba = rgb.copy(); rgba.putalpha(a2)
    rgba = rgba.crop(a2.point(lambda v: 255 if v > 40 else 0).getbbox())
    s = max(rgba.size); c = Image.new('RGBA', (s, s), (0, 0, 0, 0)); c.paste(rgba, ((s - rgba.size[0]) // 2, s - rgba.size[1]), rgba)
    anh[k] = c.resize((256, 256), Image.LANCZOS); print(k, 'mảng', n - 1)
for t, k in TT.items():
    anh[k].save(f'{out}/{t}.webp', 'WEBP', quality=86, method=6)
print('OK', len(TT), 'trạng thái')
