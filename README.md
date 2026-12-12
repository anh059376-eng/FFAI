# Sổ Sách AI · Đội FFAI (AI in Economics 2026)

Trợ lý ghi sổ cho **hộ kinh doanh** ở Việt Nam. Người bán gõ hoặc nói một câu như *"bán 2 áo 150k tiền mặt"*, chụp biên lai chuyển khoản, hoặc nối biến động số dư ngân hàng; Sổ Sách AI tách thành giao dịch, phân loại (bán hàng, nhập hàng, cá nhân), ghi vào sổ doanh thu mẫu **S1a-HKD** và cảnh báo khi doanh thu tiến gần ngưỡng.

> Nguyên tắc: AI chỉ **đọc và phân loại**. Mọi phép cộng dồn, tính ngưỡng, xuất sổ do code thường tính. Sản phẩm **không ước tính thuế thay người dùng**. Giao dịch AI không chắc chắn sẽ vào mục *Chờ duyệt* để người bán xác nhận.

- Web chạy thật: https://so-sach-ai-attribute.netlify.app
- Trang quản trị: https://so-sach-ai-attribute.netlify.app/admin.html
- Bản demo (lưu trong trình duyệt, không cần tài khoản): https://so-sach-ai-attribute.netlify.app/demo.html

## Thành viên

| Họ tên | MSSV | Vai trò |
|---|---|---|
| Phạm Nguyễn Phương Anh | 24126009 | Trưởng nhóm |
| Nguyễn Tuấn Anh | 24126007 | Thành viên |
| Nguyễn Tấn Phúc | 24126181 | Thành viên |
| Lê Văn Thành Anh | 24126003 | Thành viên |

## Tính năng chính

- **Trợ lý ghi sổ dùng LLM Google Gemini** (chat, giọng nói, ảnh chứng từ): Gemini đọc tin nhắn/ảnh, trả JSON có độ tin cậy và lý do; lỗi hoặc hết hạn mức thì tự quay về bộ quy tắc từ khoá trong trình duyệt. Mỗi khoản AI đọc có nhãn **"AI xx%"**.
- **Phân biệt tiền cá nhân và doanh thu (2 lớp):** biến động số dư từ SePay / sao kê qua bộ quy tắc (lớp 1) rồi Gemini (lớp 2) đọc nội dung chuyển khoản, tên người chuyển, trả loại + độ tin cậy + dấu hiệu + lý do. Hai lớp khác nhau thì vào Chờ duyệt. Tiền cá nhân có nhãn riêng, không vào sổ S1a và ngưỡng; Tổng quan có thẻ "Tiền vào tài khoản: doanh thu hay tiền cá nhân?".
- **An toàn AI:** chống prompt injection 8 lớp, nhật ký sử dụng AI (bảng `ai_nhat_ky`, trang quản trị *Nhật ký AI*), điều khoản sử dụng + 3 xác nhận bắt buộc, chọn "tự ghi" hay "luôn hỏi tôi". Chi tiết: [docs/AN-TOAN-AI.md](docs/AN-TOAN-AI.md).
- **Chờ duyệt**: giao dịch mơ hồ hoặc số tiền lệch giữa AI và bộ quy tắc phải được người bán xác nhận hoặc sửa.
- **Sổ sách**: sổ doanh thu S1a-HKD, chi phí, đối soát, tổng hợp tháng; xuất file **.xlsx** định dạng in A4.
- **Ngân hàng & sàn**: nhận biến động số dư thật qua **webhook SePay**; nhập file CSV từ Shopee, TikTok Shop, Lazada; đối soát tiền sàn về, chống trùng.
- **Tổng quan**: doanh thu theo tháng, kênh bán, cảnh báo ngưỡng doanh thu.
- **Bé Sổ**: linh vật hỏi đáp về cách dùng và quy định sổ sách, trả lời dựa trên tài liệu quản trị viên đã nạp (có nguồn).
- **Tài khoản**: đăng ký bằng email + mã 6 số, quên/đổi mật khẩu, mỗi hộ có sổ riêng; trang quản trị khoá/mở tài khoản, đặt ngành, ngưỡng, nạp văn bản pháp lý.
- Giao diện sáng/tối, chỉnh cỡ chữ, dùng tốt trên điện thoại.

## Công nghệ

| Phần | Công nghệ |
|---|---|
| Giao diện | HTML, CSS, JavaScript thuần (không framework), chạy tĩnh trên **Netlify** |
| Đọc ảnh tại máy | Tesseract.js (OCR tiếng Việt, chạy trong trình duyệt) |
| Cơ sở dữ liệu, đăng nhập | **Supabase** (PostgreSQL, Auth, Row Level Security) |
| Hàm máy chủ | Supabase Edge Functions (Deno, TypeScript) |
| Mô hình AI | **Google Gemini** (gemini-3.5-flash, tự chuyển bản lite khi hết hạn mức) |
| Ngân hàng | Webhook **SePay** |

## Cấu trúc thư mục

```
web/                 Mã web đang chạy trên Netlify (đúng bản deploy 25/11/2026)
  index.html         Trang người bán (tài khoản thật qua Supabase)
  admin.html         Trang quản trị
  demo.html, admin-demo.html   Bản demo, dữ liệu lưu localStorage
  config.js          URL + khoá anon Supabase (khoá công khai, dữ liệu được bảo vệ bằng RLS)
  assets/app.js      Toàn bộ logic ứng dụng
  assets/app.css     Giao diện
  assets/du-lieu-mau.js        Dữ liệu mẫu 1 năm của shop thời trang (giả lập)
  assets/<linh-vat>/ Ảnh động linh vật; assets/nh/ logo ngân hàng & sàn; assets/ocr/ Tesseract
supabase/
  schema.sql         Bảng profiles, so_lieu, he_thong + trigger + RLS
  bo-sung-bao-mat.sql
  migrations/        Các thay đổi đã chạy trên dự án thật (khoá hàm nội bộ, bảng SePay)
  functions/
    doc-giao-dich/   Gemini tách tin nhắn/ảnh thành giao dịch; chế độ "phan_loai" phân biệt tiền cá nhân / doanh thu
                     (JSON có schema, kiểm lại ở máy chủ). an-toan.ts: chống prompt injection + ghi nhật ký AI
    hoi-dap/         Bé Sổ trả lời câu hỏi dựa trên tài liệu có nguồn
    sepay-webhook/   Nhận biến động số dư từ SePay, chống trùng
  README.md          Hướng dẫn nối Supabase, bật mail mã 6 số
scripts/             Mã nguồn dựng web: demo_tpl.html (bản gốc 1 file), auth.js, kn.js, icons.js,
                     build_netlify.py (tách thành web/), patches/ (các đợt nâng cấp), tach-nen/ (xử lý ảnh linh vật)
tests/               Kiểm thử giao diện tự động bằng Playwright
netlify.toml         Netlify xuất bản thư mục web/
```

## Chạy thử tại máy

Không cần cài đặt gì để xem web:

```bash
cd web
python3 -m http.server 8765
# mở http://localhost:8765/demo.html  (bản demo, không cần Supabase)
# mở http://localhost:8765/           (bản thật, dùng Supabase trong config.js)
```

Chạy kiểm thử giao diện (cần Node.js và Playwright):

```bash
npm i -D playwright && npx playwright install chromium
cd web && python3 -m http.server 8765 &      # một số test dùng cổng 8767, xem đầu file
mkdir -p tests/out && node tests/t16.js tests/out
```

## Tự triển khai phần máy chủ

1. Tạo dự án Supabase, chạy `supabase/schema.sql`, `supabase/bo-sung-bao-mat.sql`, rồi các file trong `supabase/migrations/` theo thứ tự.
2. Làm theo `supabase/README.md` để bật xác nhận email bằng mã 6 số.
3. Đặt secret cho Edge Functions (Supabase → Edge Functions → Secrets): `gemini_API` = khoá Gemini của bạn. **Khoá này không nằm trong repo.**
4. Deploy hàm: `supabase functions deploy doc-giao-dich`, `hoi-dap`, `sepay-webhook --no-verify-jwt` (webhook tự kiểm khoá riêng).
5. Sửa `web/config.js` thành URL và khoá **anon** của dự án bạn, rồi đưa thư mục `web/` lên Netlify.

## Bảo mật

- Không có khoá bí mật nào trong repo. Khoá Gemini chỉ nằm trong secret của Supabase; `config.js` chỉ chứa khoá anon (vai trò `anon`, được phép công khai).
- Mọi bảng bật Row Level Security: người bán chỉ đọc/ghi sổ của mình; quản trị viên đọc được tất cả.
- Webhook SePay chỉ lưu 4 số cuối tài khoản ngân hàng.

- **Chống prompt injection:** lọc + đóng khung đầu vào bằng thẻ mã ngẫu nhiên, system prompt cố định ở máy chủ, nhận diện mẫu tấn công, kiểm đầu ra JSON, AI không có quyền ghi sổ. Xem [docs/AN-TOAN-AI.md](docs/AN-TOAN-AI.md).
- **Nhật ký sử dụng AI:** mọi lượt gọi Gemini ghi vào `ai_nhat_ky` (không lưu nội dung gốc); người bán xem lượt của mình, quản trị viên xem tất cả.
- **Điều khoản:** người dùng phải đọc và xác nhận trước khi dùng; phiên bản và thời điểm đồng ý được lưu.

## Giới hạn và cách đã khắc phục

| Giới hạn (vòng 2) | Trạng thái 12/12/2026 |
|---|---|
| Hàm AI chưa giới hạn số lần gọi | **Đã khắc phục** 10/12: 60 lượt/ngày/tài khoản, bản dùng thử 20/IP và 300 tổng (`gioi-han.ts`, bảng `ai_luot`) |
| AI tự tin quá với tin mơ hồ ("có người ck 500k", "Lan chuyển 300k") | **Đã khắc phục:** prompt phân loại quy định chỉ có tên người / "chuyển khoản" chung chung thì "chưa rõ" ≤ 0,5; hai lớp khác nhau luôn vào Chờ duyệt; số tiền AI trả phải có trong tin |
| Chưa phân biệt rõ tiền cá nhân với doanh thu trên tài khoản dùng chung | **Đã khắc phục:** lớp 2 Gemini cho biến động số dư, nhãn và thẻ tổng hợp riêng |
| Chưa có biện pháp chống prompt injection, nhật ký AI, điều khoản | **Đã khắc phục** (xem trên) |
| Nhận diện prompt injection theo mẫu không bắt hết biến thể | Còn: giảm thiểu bằng kiểm đầu ra + AI không có quyền ghi sổ + người bán duyệt |
| Mẫu sổ S1a-HKD dựng theo nguồn thứ cấp về Thông tư 152/2025/TT-BTC | Còn: chưa đối chiếu bản công báo |
| Chưa có sổ S2a–S2e cho hộ trên 1 tỷ | Còn: Bé Sổ nói rõ giới hạn này |

Ghi chú khác:

- Các script trong `scripts/` là công cụ dựng qua từng đợt; đường dẫn bên trong trỏ tới thư mục làm việc lúc phát triển, cần sửa trước khi chạy lại.
