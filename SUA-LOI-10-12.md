# Sổ Sách AI: tóm tắt các sửa đổi ngày 09–10/12/2026

Đội FFAI · bài thi AI in Economics 2026 · repo `FFAI` (gốc: commit `11b818d`, bản chạy thật 25/11)

Trạng thái: **code đã sửa xong và đã chạy thử trên máy, CHƯA đưa lên web thật**. Lý do: công cụ Supabase và Netlify trong chat cần một bước xác nhận mà khung chat không hiện được, nên việc deploy chuyển sang Claude Code trong VS Code (xem mục 5).

---

## 1. Ngưỡng doanh thu 1 tỷ (NĐ 141/2026)

**Vấn đề.** Ứng dụng đặt ngưỡng mặc định 1 tỷ (`app.js:93`), nhưng Bé Sổ vẫn trả lời "500 triệu". Nguyên nhân: prompt của hàm `hoi-dap` (dòng 22) ghi mốc 500 triệu, còn kho văn bản pháp lý chỉ có 6 văn bản và chưa có NĐ 141/2026.

**Căn cứ.** NĐ 141/2026/NĐ-CP (29/4/2026, sửa NĐ 68/2026, áp dụng từ 01/01/2026) nâng ngưỡng doanh thu không phải nộp thuế GTGT, TNCN của hộ kinh doanh từ 500 triệu lên 1 tỷ đồng/năm. Hộ từ 1 tỷ trở xuống ghi sổ mẫu S1a-HKD (TT 152/2025). Nguồn đã đọc: PLO, MISA AMIS, STAX, Tư vấn Thuế HD. Đây đều là nguồn thứ cấp, chưa đối chiếu toàn văn trên công báo.

**Đã sửa.**
- `supabase/functions/hoi-dap/index.ts`: dòng 22 đổi sang 1 tỷ. Thêm một quy tắc cho Bé Sổ: nếu tài liệu còn ghi 500 triệu thì đó là mốc cũ, phải trả lời theo 1 tỷ và nói rõ là đã thay đổi.
- `web/assets/app.js`: thêm văn bản thứ 7 `07-ND-141-2026-nang-nguong-1-ty` vào bộ luật mẫu (bản dùng thử), và thêm câu hỏi thường gặp "Doanh thu bao nhiêu thì phải nộp thuế?" có nguồn.
- `supabase/nap-nd141.sql`: lệnh nạp NĐ 141 vào kho văn bản thật (chạy lại cũng không bị trùng).

## 2. Giới hạn lượt gọi AI

**Vấn đề.** Hai hàm AI (`doc-giao-dich`, `hoi-dap`) gọi được chỉ bằng khóa anon công khai và không giới hạn số lần. Ai cũng có thể gọi liên tục để đốt hết hạn mức Gemini, đúng lúc đang demo.

**Phương pháp.** Đếm lượt theo ngày (giờ Việt Nam) ở phía máy chủ:

| Đối tượng | Nhận biết | Giới hạn mỗi hàm |
|---|---|---|
| Người đã đăng nhập | Token phiên thật, kiểm bằng `/auth/v1/user` | 60 lượt/ngày/tài khoản |
| Bản dùng thử | Chỉ có khóa anon | 20 lượt/ngày/IP, và tổng 300 lượt/ngày |

- Hết lượt thì hàm trả 429 kèm lời nhắn, và web tự quay về bộ quy tắc như khi lỗi mạng.
- IP được băm SHA-256 trước khi lưu, không lưu IP gốc.
- Nếu bộ đếm gặp lỗi thì vẫn cho gọi (fail-open) và ghi log, để AI không bị tắt giữa buổi chung kết.
- Bản dùng thử vẫn gọi được AI, chủ ý để giám khảo thử được mà không cần tạo tài khoản.

**File.**
- `supabase/functions/{hoi-dap,doc-giao-dich}/gioi-han.ts`: hàm `kiemTraLuot`, được gọi ở đầu mỗi hàm AI.
- `supabase/migrations/20261209120000_gioi_han_ai.sql`: bảng `ai_luot` (bật RLS, không policy) và hàm `tang_luot_ai`. Chỉ `service_role` gọi được hàm này. Việc tăng lượt dùng một câu `insert … on conflict … where so_lan < giới hạn` nên không bị đếm sai khi nhiều request đến cùng lúc.

## 3. Bảo mật: nhật ký admin và 2FA

**Vấn đề (đã kiểm trên database thật 10/12).**
1. Bảng `he_thong` có policy đọc `using (true)` cho mọi tài khoản. Nhật ký quản trị (5 dòng có email admin) lại nằm trong dòng `chung` của bảng này, nên người bán nào cũng đọc được.
2. Không policy nào đòi `aal2`. 2FA chỉ được kiểm ở giao diện (`app.js:180`): ai có mật khẩu là gọi thẳng API đọc được sổ.

**Phương pháp** (`supabase/migrations/20261210030000_bao_mat_chung_ket.sql`):
- **Tách nhật ký**: chuyển `log` sang dòng mới `khoa = 'nhat_ky'`, xóa khỏi dòng `chung`. Policy đọc mới: `khoa <> 'nhat_ky' or is_admin()`.
- **2FA ở database**: thêm hàm `du_xac_thuc()`. Hàm trả đúng khi phiên ở mức `aal2`, hoặc khi tài khoản chưa bật ứng dụng xác thực. Gắn hàm này làm policy **restrictive** "can 2 lop" cho `profiles`, `so_lieu`, `he_thong`, `sepay_gd`, `sepay_khoa`. Policy restrictive được cộng (AND) với các policy cũ, nên quyền chỉ có thể hẹp đi chứ không rộng thêm. Cách làm theo mẫu trong tài liệu MFA của Supabase.
- Ảnh hưởng: ngày 10/12 chưa tài khoản nào bật 2FA, nên không ai bị chặn. Web cũng đã bắt nhập mã 2FA trước khi tải sổ (`app.js:174`), nên người dùng đúng quy trình không bị ảnh hưởng.
- Web (`app.js`, hàm `taiHT` và `luuHT`): đọc 2 dòng `chung` và `nhat_ky` rồi ghép lại. Người bán không đọc được dòng `nhat_ky` nên nhận nhật ký rỗng. Admin lưu thì ghi tách thành 2 dòng.

## 4. Hai thiết bị ghi đè sổ

**Vấn đề.** Mỗi lần lưu, web upsert **cả sổ** thành một dòng JSON (`app.js:198`, `app.js:608`). Hai thiết bị cùng mở thì bản lưu sau đè mất dữ liệu của bản trước mà không ai hay.

**Phương pháp: khóa lạc quan (optimistic concurrency) bằng cột `cap_nhat`.** Không đổi cấu trúc dữ liệu, vì tách thành từng giao dịch là việc lớn, quá rủi ro trong ngày chung kết.
- Hàm SQL `luu_so(p_data, p_cu)` chạy với quyền người gọi nên RLS vẫn áp dụng. Hàm khóa dòng (`for update`) và chỉ ghi khi `cap_nhat` trên máy chủ bằng đúng `p_cu`, tức thời điểm của bản mà thiết bị này đã tải về. Nếu khác, hàm trả `ok=false` và không ghi gì.
- Web:
  - `taiSo` nhớ lại `cap_nhat`.
  - Mọi lần lưu đi qua một hàng đợi (`_ghi`), để 2 lần lưu sát nhau không bị báo xung đột giả.
  - Khi xung đột, web tải bản mới nhất và báo: "Sổ vừa được sửa trên thiết bị khác… thao tác vừa rồi chưa lưu, bạn làm lại giúp nhé".
  - Khi người dùng quay lại tab (`visibilitychange`), web kiểm xem sổ có bản mới không. Có thì tải lại trước khi người dùng thao tác.
  - Đường lưu SePay (`luuNgay`) cũng dùng chung cơ chế này.
- Giới hạn: khi xung đột, thao tác cuối của thiết bị đến sau phải làm lại. Web không tự gộp. Tự gộp cần tách giao dịch thành bảng riêng, nên để vào lộ trình sau cuộc thi.

## 5. Đã kiểm tra

- Kiểm kiểu TypeScript cho cả 2 hàm: đạt. `app.js` không lỗi cú pháp.
- Chạy thử bằng Playwright trên bản web cục bộ:
  - Bản dùng thử: tải trang không lỗi, có câu hỏi thường gặp mới và văn bản NĐ 141.
  - Supabase giả lập: thiết bị khác lưu chen vào thì web không ghi đè, tự tải bản mới và hiện thông báo. Lần lưu tiếp theo thành công. Hai lần lưu liên tiếp không báo xung đột giả.
- Bộ đếm lượt (máy chủ giả lập): đặt giới hạn 2 thì lượt thứ 3 bị chặn. Khi bộ đếm lỗi thì vẫn cho qua.
- **Chưa kiểm**: chạy SQL trên database thật, và gọi hàm thật sau khi deploy. Cả hai làm ở bước 6.

## 6. Cách đưa lên web (làm trong Claude Code ở VS Code)

Mở Terminal trong VS Code ở thư mục FFAI, gõ `claude`, rồi dán yêu cầu sau. Claude sẽ hỏi xác nhận từng bước, bạn chọn Yes:

> Dùng MCP Supabase (project sekmuvyznfufkqwkxtte) và Netlify, làm theo thứ tự:
> 1. apply_migration nội dung file supabase/migrations/20261209120000_gioi_han_ai.sql (tên gioi_han_ai), rồi file supabase/migrations/20261210030000_bao_mat_chung_ket.sql (tên bao_mat_chung_ket).
> 2. execute_sql nội dung file supabase/nap-nd141.sql.
> 3. deploy_edge_function "hoi-dap" và "doc-giao-dich", verify_jwt = true, mỗi hàm gửi 2 file index.ts và gioi-han.ts trong thư mục của hàm.
> 4. Deploy thư mục web/ lên Netlify site so-sach-ai-attribute (production).
> 5. Kiểm tra: gọi thử hàm hoi-dap bằng khóa anon trong web/config.js với câu "doanh thu bao nhiêu thì phải nộp thuế", phải trả lời mốc 1 tỷ; xác nhận bảng ai_luot có dòng đếm mới.

Sau khi deploy: mở https://so-sach-ai-attribute.netlify.app, đăng nhập và ghi thử 1 giao dịch, hỏi Bé Sổ về ngưỡng thuế, và đăng nhập trang /admin.html để xem nhật ký vẫn hiện đủ.

**Dọn dẹp (không bắt buộc):**
- Xóa thư mục `supabase/functions/_shared/`. Thư mục này không còn được dùng vì file giới hạn lượt đã chép vào từng hàm.
- Xóa hàm thừa `doc-giao-dich-thu` trên Supabase.
- Chuyển repo GitHub về Private.
