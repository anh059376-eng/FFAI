# Tách nền trắng 6 ảnh kỳ lân -> assets/kylan/<trạng thái>.webp (256x256, nhân vật đứng đáy)
# Dùng: python3 tachnen_kylan.py <thư mục ra>
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
U = '/mnt/user-data/uploads/hearth/'
GOC = {  # ảnh gốc người dùng gửi 23/11/2026
  'lapLanh': '883f49c5-d7ea-4785-b1f5-612e707cb97a', 'buon': '21283b4a-9e32-4c17-b4aa-4ab0ac56dc5e',
  'gian': '894639b3-1b75-4730-8a10-edb273015992', 'ngac': 'c6540bdc-65a3-4147-b6b9-afdc6d249cfc',
  'vuiNhon': '26a0dded-0f3e-4325-a6cc-e5795a75c634', 'ngap': 'e8957df2-2b64-4f58-a5d7-2afd6a49c2ab'}
# trạng thái app dùng -> ảnh kỳ lân
TT = {'ngoi': 'lapLanh', 'dung': 'lapLanh', 'dibo': 'lapLanh', 'chay': 'lapLanh',
      'vaytay': 'vuiNhon', 'nhay': 'vuiNhon', 'vui': 'vuiNhon',
      'ngac': 'ngac', 'tomo': 'ngac', 'xoay': 'ngac', 'gian': 'gian', 'ngu': 'ngap', 'buon': 'buon'}
out = sys.argv[1]
anh = {}
for k, d in GOC.items():
    im = Image.open(f'{U}{d}/{d}.png').convert('RGB'); a = np.asarray(im).astype(int)
    cand = ((a.min(2) >= 253) & (a.max(2) - a.min(2) <= 2)).astype(np.uint8) * 255  # nền ~254 trung tính; vệt sáng trên đầu ~251 hơi hồng
    m = Image.fromarray(cand, 'L').copy(); W, H = m.size
    for x in range(0, W, 3):
        for y in (0, H - 1):
            if m.getpixel((x, y)) == 255: ImageDraw.floodfill(m, (x, y), 128)
    for y in range(0, H, 3):
        for x in (0, W - 1):
            if m.getpixel((x, y)) == 255: ImageDraw.floodfill(m, (x, y), 128)
    fg = Image.fromarray(((np.asarray(m) != 128) * 255).astype(np.uint8), 'L')
    fg = fg.filter(ImageFilter.MaxFilter(11)).filter(ImageFilter.MinFilter(11))  # đóng khe nhỏ ở viền
    o = fg.point(lambda v: 0 if v > 127 else 255).copy()  # lấp lỗ: chỉ giữ nền nối ra mép ảnh
    for x in range(0, W, 3):
        for y in (0, H - 1):
            if o.getpixel((x, y)) == 255: ImageDraw.floodfill(o, (x, y), 128)
    bg = (np.asarray(o) == 128)
    # bóng đổ dưới chân: ở dải 10% đáy, quét từng cột từ dưới lên, bỏ điểm sáng (bóng nhạt) cho tới khi gặp viền chân tối hơn
    ys = np.where((~bg).any(1))[0]; y1 = ys.max(); y0 = y1 - int((y1 - ys.min()) * .10)
    lum = a.mean(2)
    for x in range(W):
        for y in range(y1, y0, -1):
            if bg[y, x]: continue
            if lum[y, x] > 222: bg[y, x] = True
            else: break
    al = Image.fromarray(((~bg) * 255).astype(np.uint8), 'L').filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    rgba = im.copy(); rgba.putalpha(al)
    rgba = rgba.crop(al.point(lambda v: 255 if v > 40 else 0).getbbox())
    s = max(rgba.size); c = Image.new('RGBA', (s, s), (0, 0, 0, 0)); c.paste(rgba, ((s - rgba.size[0]) // 2, s - rgba.size[1]), rgba)
    anh[k] = c.resize((256, 256), Image.LANCZOS)
for t, k in TT.items():
    anh[k].save(f'{out}/{t}.webp', 'WEBP', quality=86, method=6)
print('OK', len(TT), 'trạng thái')
