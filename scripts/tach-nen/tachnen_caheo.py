# Tách nền trắng 10 ảnh cá heo -> assets/caheo/<trạng thái>.webp (256x256, nhân vật đứng đáy)
# Dùng: python3 tachnen_caheo.py <thư mục ra>
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
U = '/mnt/user-data/uploads/hearth/'
GOC = {  # 10 ảnh cá heo người dùng gửi 23/11/2026
  'vuiChao': 'faa488f4-c6ff-4f30-a242-36b88cabf9c4', 'xoaMa': '8ed3e1b0-5ff4-47a4-a527-51f474bf0d70',
  'hoi': '5c70feae-8532-4cbc-ab43-64e4882f8256', 'ngac': 'f94a50aa-9480-43a2-be52-acb075d235be',
  'khoc': '582ff3ae-9bd6-435a-a322-bd00a3410c18', 'gian': 'a73de830-1ac0-4412-84ac-e6936f009039',
  'tim': 'f3d7ec12-69c3-4f69-9e6d-5c3b6f262866', 'ngu': '2c8bd589-352c-4d65-b73b-5fdf0cba7493',
  'hi': '420512b6-910b-42f9-9ea6-50c41b8efe94', 'nhayCang': '6e77071e-b687-4dae-a5e9-be63672a7af1'}
TT = {'ngoi': 'vuiChao', 'dung': 'vuiChao', 'chay': 'vuiChao', 'dibo': 'tim',
      'vaytay': 'hi', 'nhay': 'xoaMa', 'vui': 'nhayCang',
      'ngac': 'ngac', 'tomo': 'hoi', 'xoay': 'hoi', 'gian': 'gian', 'ngu': 'ngu', 'buon': 'khoc'}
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
    ys = np.where((~bg).any(1))[0]; y1 = ys.max(); y0 = y1 - int((y1 - ys.min()) * .16)
    lum = a.mean(2)
    for x in range(W):
        for y in range(y1, y0, -1):
            if bg[y, x]: continue
            if a[y, x].max() - a[y, x].min() < 40 and lum[y, x] > 150: bg[y, x] = True  # bóng xám nhạt; nước bắn và thân cá heo đều xanh đậm màu
            else: break
    if k == 'ngu':  # cá heo nằm ngủ: bóng xám trải rộng sau lưng -> loang từ nền qua vùng xám nhạt ở nửa dưới
        band = np.zeros_like(bg); band[int(H * .55):] = True
        xam = band & (a.max(2) - a.min(2) < 40) & (lum > 150)
        g = Image.fromarray(((bg | xam) * 255).astype(np.uint8), 'L').copy()
        for x in range(0, W, 3):
            for y in (0, H - 1):
                if g.getpixel((x, y)) == 255: ImageDraw.floodfill(g, (x, y), 128)
        bg = np.asarray(g) == 128
    al = Image.fromarray(((~bg) * 255).astype(np.uint8), 'L').filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    rgba = im.copy(); rgba.putalpha(al)
    rgba = rgba.crop(al.point(lambda v: 255 if v > 40 else 0).getbbox())
    s = max(rgba.size); c = Image.new('RGBA', (s, s), (0, 0, 0, 0)); c.paste(rgba, ((s - rgba.size[0]) // 2, s - rgba.size[1]), rgba)
    anh[k] = c.resize((256, 256), Image.LANCZOS)
for t, k in TT.items():
    anh[k].save(f'{out}/{t}.webp', 'WEBP', quality=86, method=6)
print('OK', len(TT), 'trạng thái')
