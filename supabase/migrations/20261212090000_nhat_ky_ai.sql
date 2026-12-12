-- Sổ Sách AI · Nhật ký sử dụng AI (12/12/2026, theo góp ý giảng viên vòng chung kết)
-- Mỗi lượt Edge Function gọi Gemini (đọc tin nhắn/ảnh, phân loại tiền cá nhân - doanh thu, hỏi đáp Bé Sổ)
-- ghi MỘT dòng ở đây: ai gọi, lúc nào, chức năng, model, thời gian, kết quả, độ tin cậy trung bình,
-- điểm nghi prompt injection. KHÔNG lưu nội dung tin nhắn / ảnh; chỉ lưu độ dài, và đoạn trích ≤160 ký tự
-- khi lượt đó bị nghi tấn công (để quản trị viên kiểm tra).
create table if not exists public.ai_nhat_ky(
  id bigint generated always as identity primary key,
  luc timestamptz not null default now(),
  ham text not null,                      -- doc-giao-dich | hoi-dap
  che_do text,                            -- tin_nhan | anh | phan_loai | hoi_dap
  user_id uuid references auth.users(id) on delete set null, -- null = bản dùng thử
  ip_bam text,                            -- mã băm IP (bản dùng thử), không lưu IP gốc
  model text,
  ms integer,
  ket_qua text not null check (ket_qua in ('ok','loi','het_luot','chan','nghi_ngo')),
  so_gd integer,
  tin_cay_tb numeric(4,3),
  diem_injection smallint not null default 0,
  dau_hieu text[] not null default '{}',
  do_dai integer,
  trich text check (char_length(trich) <= 160),
  chi_tiet jsonb not null default '{}'::jsonb
);
create index if not exists ai_nhat_ky_luc on public.ai_nhat_ky(luc desc);
create index if not exists ai_nhat_ky_user on public.ai_nhat_ky(user_id, luc desc);

alter table public.ai_nhat_ky enable row level security;
revoke all on public.ai_nhat_ky from anon, authenticated;
grant select on public.ai_nhat_ky to authenticated;
-- Chỉ Edge Function (service_role, bỏ qua RLS) được ghi. Không ai sửa/xóa qua API.
-- Quản trị viên xem tất cả; người bán chỉ xem lượt của chính mình (minh bạch: "AI đã đọc gì của tôi").
drop policy if exists "admin xem nhat ky ai" on public.ai_nhat_ky;
create policy "admin xem nhat ky ai" on public.ai_nhat_ky for select to authenticated using (public.is_admin());
drop policy if exists "toi xem nhat ky ai" on public.ai_nhat_ky;
create policy "toi xem nhat ky ai" on public.ai_nhat_ky for select to authenticated using (user_id = auth.uid());
-- Bảo mật 2 lớp ở DB (cùng cơ chế migration 20261210030000).
drop policy if exists "can 2 lop" on public.ai_nhat_ky;
create policy "can 2 lop" on public.ai_nhat_ky as restrictive for select to authenticated using (public.du_xac_thuc());

-- Giữ 180 ngày. Gọi định kỳ (pg_cron) hoặc tay: select public.don_nhat_ky_ai();
create or replace function public.don_nhat_ky_ai() returns integer
language sql security definer set search_path = public as $$
  with x as (delete from ai_nhat_ky where luc < now() - interval '180 days' returning 1) select count(*)::int from x;
$$;
revoke all on function public.don_nhat_ky_ai() from public, anon, authenticated;
grant execute on function public.don_nhat_ky_ai() to service_role;

-- Đồng ý điều khoản: lưu phiên bản + thời điểm trên hồ sơ (bằng chứng người dùng đã xác nhận).
alter table public.profiles add column if not exists dieu_khoan_phien_ban text;
alter table public.profiles add column if not exists dieu_khoan_luc timestamptz;
