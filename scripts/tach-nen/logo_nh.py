# Cắt biểu tượng logo ngân hàng (người dùng gửi 23/11/2026) -> assets/nh/<mã>.png (vuông 96x96, nền trong suốt)
# Dùng: python3 logo_nh.py <thư mục ra> <thư mục xem thử>
import sys, numpy as np
from PIL import Image
U = '/mnt/user-data/uploads/hearth/'
# mã ngân hàng trong app -> (file, cách cắt) ; 'trai' = cụm cột đầu tiên bên trái (biểu tượng), (x0,y0,x1,y1) = khung cắt cố định, 'het' = cả logo
L = {'vcb': ('0e7a0d2e-46f7-4f95-926a-6f5ce2cba2f9', (245, 0, 328, 80)), 'tpb': ('b647c651-3eee-4b63-a7ff-2092774bf626', 'trai'),
     'mb': ('0f19d0ef-2a55-46aa-ba4a-2a2e6a8dd007', 'trai'), 'ctg': ('176a7157-32cd-4be6-b535-2c32b906793d', (245, 66, 300, 125)),
     'vpb': ('941b70e8-8278-4125-adc1-b3ca7be3cef7', (0, 0, 42, 35)), 'acb': ('e1246b63-43ae-449a-a168-7c7569295de5', 'het'),
     'tcb': ('17aa9455-f37c-40a9-8972-389185c06667', 'het'),
     # đợt 2 (23/11/2026 23:38): BIDV lấy bông hoa, TikTok lấy hình tròn, Shopee lấy túi (bỏ chữ), Lazada lấy trái tim (bỏ nền xanh)
     'bidv': ('3656b3dc-623c-4559-967f-665825c8f2eb', (957, 0, 1280, 345)), 'tiktok': ('c43298e2-5d5b-4318-a6c4-548b3374e8e3', (50, 50, 504, 504)),
     'shopee': ('2de40fb4-f16b-4f22-87b1-af6f1648d7cf', (70, 20, 430, 355)), 'lazada': ('87e0e388-d6fe-4cd7-8080-910a71293c9c', 'het')}
out, xem = sys.argv[1], sys.argv[2]
def cum(mask, truc):  # các đoạn liên tiếp có điểm ảnh theo trục
    p = mask.any(truc); d = []; i = 0
    while i < len(p):
        if p[i]:
            j = i
            while j < len(p) and p[j]: j += 1
            d.append((i, j)); i = j
        else: i += 1
    return d
anh = []
for k, (f, cach) in L.items():
    im = Image.open(f'{U}{f}/{f}.png').convert('RGBA'); a = np.asarray(im).astype(int)
    if a[0, 0, 3] == 255:  # nền trắng -> trong suốt (mềm theo độ trắng)
        tr = a[..., :3].min(2); al = np.clip((255 - tr) * 255 // 40, 0, 255)
        a[..., 3] = np.minimum(a[..., 3], al)
    if k == 'lazada':  # bỏ nền xanh dương của biểu tượng app
        r, g, bl = a[..., 0], a[..., 1], a[..., 2]
        a[..., 3] = np.where((bl > r + 50) & (bl > g + 50), 0, a[..., 3])
    m = a[..., 3] > 30
    if isinstance(cach, tuple):  # khung cắt cố định (biểu tượng dính chữ)
        m2 = np.zeros_like(m); x0, y0, x1, y1 = cach; m2[y0:y1, x0:x1] = m[y0:y1, x0:x1]; m = m2
    elif cach == 'trai':
        x0, x1 = cum(m, 0)[0]; m2 = np.zeros_like(m); m2[:, x0:x1] = m[:, x0:x1]; m = m2
    elif cach == 'tren':
        y0, y1 = cum(m, 1)[0]; m2 = np.zeros_like(m); m2[y0:y1] = m[y0:y1]; m = m2
    elif cach == 'tron':  # VietinBank: biểu tượng tròn là cụm cột cuối
        x0, x1 = cum(m, 0)[-1]; m2 = np.zeros_like(m); m2[:, x0:x1] = m[:, x0:x1]; m = m2
    ys, xs = np.where(m); box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
    c = Image.fromarray(a.astype(np.uint8), 'RGBA').crop(box)
    if k == 'tiktok':  # cắt theo hình tròn để bỏ nền xám quanh logo
        tron = Image.new('L', c.size, 0); from PIL import ImageDraw as _D; _D.Draw(tron).ellipse((2, 2, c.size[0] - 3, c.size[1] - 3), fill=255)
        c.putalpha(tron)
    s = max(c.size); n = Image.new('RGBA', (s, s), (0, 0, 0, 0)); n.paste(c, ((s - c.size[0]) // 2, (s - c.size[1]) // 2))
    n = n.resize((96, 96), Image.LANCZOS); n.save(f'{out}/{k}.png', optimize=True); anh.append(n); print(k, box)
W = Image.new('RGBA', (110 * len(anh), 110), (255, 255, 255, 255))
for i, n in enumerate(anh): W.alpha_composite(n, (i * 110 + 7, 7))
W.save(xem)
