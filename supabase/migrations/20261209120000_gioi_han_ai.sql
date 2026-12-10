-- Bộ đếm lượt gọi AI theo ngày (giờ Việt Nam). Chỉ Edge Function (khóa service_role) đọc/ghi.
-- khoa: "<tên hàm>:nguoi:<user_id>", "<tên hàm>:ip:<mã băm IP>" hoặc "<tên hàm>:demo".
create table if not exists public.ai_luot(
  khoa text not null,
  ngay date not null default (now() at time zone 'Asia/Ho_Chi_Minh')::date,
  so_lan integer not null default 0,
  primary key (khoa, ngay));
alter table public.ai_luot enable row level security; -- không có policy: anon/authenticated không đọc được
revoke all on public.ai_luot from anon, authenticated;

-- Tăng 1 lượt nếu chưa chạm giới hạn. Trả về true nếu còn lượt (đã tính lượt này), false nếu đã hết.
create or replace function public.tang_luot_ai(p_khoa text, p_gioi_han integer) returns boolean
language plpgsql security definer set search_path = public as $$
declare d date := (now() at time zone 'Asia/Ho_Chi_Minh')::date; n integer;
begin
  insert into ai_luot(khoa, ngay, so_lan) values (left(p_khoa, 120), d, 1)
  on conflict (khoa, ngay) do update set so_lan = ai_luot.so_lan + 1
    where ai_luot.so_lan < p_gioi_han
  returning so_lan into n;
  delete from ai_luot where ngay < d - 7; -- dọn số đếm cũ
  return n is not null;
end $$;
revoke all on function public.tang_luot_ai(text, integer) from public, anon, authenticated;
grant execute on function public.tang_luot_ai(text, integer) to service_role;
