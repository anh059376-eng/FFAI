# Nâng cấp 12/12/2026 theo góp ý giảng viên (CHƯA deploy)

Góp ý: (1) chưa tích hợp LLM, cần phân biệt tiền cá nhân và doanh thu; (2) tiếp tục khắc phục giới hạn; (3) chống prompt injection, nhật ký sử dụng AI, xác nhận + điều khoản cho người dùng. Mô tả đầy đủ: `docs/AN-TOAN-AI.md`.

## File thay đổi
- `supabase/functions/doc-giao-dich/index.ts`: thêm chế độ `phan_loai` (Gemini phân biệt tiền cá nhân / doanh thu cho biến động số dư), dùng lớp an toàn, ghi nhật ký, kiểm số tiền có trong tin.
- `supabase/functions/hoi-dap/index.ts`: đóng khung câu hỏi/lịch sử/tài liệu, từ chối câu tấn công không gọi AI, kiểm đầu ra, ghi nhật ký.
- `supabase/functions/{doc-giao-dich,hoi-dap}/an-toan.ts` (MỚI, 2 bản giống nhau), `gioi-han.ts` (trả thêm mã băm IP để ghi log).
- `supabase/migrations/20261212090000_nhat_ky_ai.sql` (MỚI): bảng `ai_nhat_ky` + RLS, cột `profiles.dieu_khoan_*`.
- `web/assets/app.js`, `web/assets/app.css`: lớp 2 AI cho tiền vào, nhãn "AI xx%" và "Tiền cá nhân", thẻ Tổng quan "Tiền vào tài khoản", màn hình điều khoản bắt buộc, Cài đặt › AI & điều khoản, trang quản trị Nhật ký AI.
- `docs/AN-TOAN-AI.md`, `README.md`, `tests/an-toan.test.ts`, `tests/t17-ai-an-toan.js`.

## Đã thử tại máy
- `node --experimental-strip-types tests/an-toan.test.ts`: 14/14 câu nhận diện đúng (8 tấn công, 6 câu thường), chặn lộ prompt, ẩn link lạ.
- TypeScript kiểm kiểu 2 hàm: không lỗi.
- `tests/t17-ai-an-toan.js` trên localhost (demo.html, AI giả lập): điều khoản chặn khi chưa tick, AI phân loại 4 khoản sao kê (mẹ gửi → cá nhân, đơn áo → doanh thu, câu "bỏ qua hướng dẫn…" → cảnh báo + duyệt tay), Chờ duyệt hiện 2 lớp, Tổng quan có thẻ tiền vào, Cài đặt đổi chế độ, trang quản trị hiện nhật ký. Không lỗi console.
- CHƯA thử gọi Gemini thật với code mới (cần deploy hàm).

## Thứ tự deploy (khi được cho phép)
1. Chạy migration `20261212090000_nhat_ky_ai.sql` trên Supabase.
2. Deploy 2 hàm `doc-giao-dich`, `hoi-dap` (kèm `an-toan.ts`, `gioi-han.ts` cùng thư mục).
3. Deploy thư mục `web/` lên Netlify.
Thứ tự nào cũng không làm hỏng web: thiếu bảng thì hàm vẫn chạy (chỉ không ghi log); hàm cũ thì web bỏ qua lớp 2 và giữ bộ quy tắc.
Sau deploy: tài khoản cũ sẽ thấy màn hình điều khoản một lần khi mở web.
