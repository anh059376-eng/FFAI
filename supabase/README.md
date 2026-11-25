# Sổ Sách AI: bật tài khoản thật và gửi mã qua email

Bản tải về chạy được ngay ở **chế độ demo**. Tài khoản và sổ được lưu trong trình duyệt. Mã xác nhận hiện ở khung "Hộp thư mô phỏng" thay vì gửi mail.
Để người dùng nhận mã thật trong hộp thư, cần nối với Supabase (có gói miễn phí). Các bước:

## 1. Tạo dự án và bảng
1. Tạo dự án tại supabase.com.
2. Mở **SQL Editor** và dán toàn bộ `supabase/schema.sql`, rồi chạy.

File này tạo:
- 3 bảng: `profiles`, `so_lieu`, `he_thong`.
- Trigger tự tạo hồ sơ khi có người đăng ký.
- Quy tắc RLS: người bán chỉ đọc và ghi sổ của mình, còn quản trị viên đọc được tất cả.

## 2. Bật xác nhận email bằng mã 6 số
Vào **Authentication → Providers → Email** và bật **Confirm email**. Sau đó vào **Authentication → Email Templates**:
- **Confirm signup**: thay nội dung bằng ví dụ `Mã xác nhận Sổ Sách AI của bạn: {{ .Token }}`
- **Reset Password**: `Mã đặt lại mật khẩu Sổ Sách AI: {{ .Token }}`

Biến `{{ .Token }}` là mã OTP theo tài liệu Supabase (Passwordless email logins). Mã mặc định hết hạn sau 1 giờ. Nên giảm xuống 600 giây (10 phút) ở mục **Email OTP Expiration**.

## 3. Cài SMTP riêng (bắt buộc nếu cho người ngoài đăng ký)
Theo tài liệu Supabase (trang *Auth SMTP*), dịch vụ mail mặc định có hai giới hạn:
- Chỉ gửi tới email của thành viên trong team dự án.
- Chỉ gửi khoảng 2 thư mỗi giờ. Tài liệu ghi rõ con số này có thể đổi mà không báo trước.

Vì vậy cần vào **Project Settings → Authentication → SMTP Settings** và nhập SMTP của một dịch vụ gửi mail (ví dụ Resend, Brevo, SendGrid, hoặc Gmail với App Password).

## 4. Điền cấu hình
Mở `config.js` và điền `supabaseUrl` cùng `supabaseAnonKey`, lấy ở **Project Settings → API**.
Khóa anon được phép công khai. **Không** dán khóa `service_role` vào đây.

## 5. Tạo quản trị viên đầu tiên
1. Đăng ký một tài khoản ở trang người bán (`index.html`) và nhập mã nhận được.
2. Chạy lệnh SQL sau (thay email):

```sql
update public.profiles set role = 'quan_tri', trang_thai = 'hoat_dong' where email = 'email-cua-ban@vidu.com';
```

3. Đăng nhập ở `admin.html`.

## Những điểm chưa kiểm chứng
- Phần nối Supabase đã viết nhưng **chưa chạy thử với một dự án thật**, vì nhóm chưa có dự án. Riêng chế độ demo đã được kiểm tra tự động.
- Mã đặt lại mật khẩu được kiểm tra bằng `verifyOtp` với `type: "recovery"`. Mã đăng ký thử `type: "email"` trước, nếu lỗi thì thử `"signup"`. Tài liệu Supabase đọc được chỉ nêu rõ `type: "email"`, nên khi cài cần thử cả hai luồng.
- Toàn bộ sổ của một người lưu thành một dòng JSON. Cách này đủ cho demo và vài nghìn giao dịch. Khi đưa vào dùng thật nên tách thành bảng giao dịch riêng.
