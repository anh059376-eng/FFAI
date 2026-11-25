-- Sổ Sách AI · Cơ sở dữ liệu Supabase cho bản có tài khoản thật
-- Chạy toàn bộ file này một lần trong Supabase → SQL Editor.

-- 1) Bảng ----------------------------------------------------------------
create table if not exists public.profiles (
  id              uuid primary key references auth.users(id) on delete cascade,
  email           text not null,
  ten_ho          text not null default '',
  role            text not null default 'nguoi_ban' check (role in ('nguoi_ban','quan_tri')),
  trang_thai      text not null default 'cho_xac_nhan' check (trang_thai in ('cho_xac_nhan','hoat_dong','khoa')),
  cfg             jsonb not null default '{}'::jsonb,   -- cấu hình riêng từng hộ: nganh, nguong, canh_bao, tu_ghi, nguon
  ghi_chu         text not null default '',
  tao_luc         timestamptz not null default now(),
  dang_nhap_cuoi  timestamptz
);

create table if not exists public.so_lieu (            -- sổ của từng người bán (một dòng JSON / tài khoản)
  user_id   uuid primary key references public.profiles(id) on delete cascade,
  data      jsonb not null,
  cap_nhat  timestamptz not null default now()
);

create table if not exists public.he_thong (           -- dữ liệu dùng chung: từ khóa phân loại, văn bản pháp lý, nhật ký quản trị
  khoa   text primary key,
  value  jsonb not null
);

-- 2) Hàm kiểm tra quyền ---------------------------------------------------
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'quan_tri' and trang_thai <> 'khoa');
$$;

create or replace function public.dang_hoat_dong() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and trang_thai = 'hoat_dong');
$$;

-- 3) Tự tạo hồ sơ khi có người đăng ký, tự kích hoạt khi xác nhận email ------
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, ten_ho, trang_thai)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'ten_ho', ''),
          case when new.email_confirmed_at is null then 'cho_xac_nhan' else 'hoat_dong' end)
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.handle_user_confirmed() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.email_confirmed_at is not null and old.email_confirmed_at is null then
    update public.profiles set trang_thai = 'hoat_dong' where id = new.id and trang_thai = 'cho_xac_nhan';
  end if;
  return new;
end $$;

drop trigger if exists on_auth_user_confirmed on auth.users;
create trigger on_auth_user_confirmed after update of email_confirmed_at on auth.users
  for each row execute function public.handle_user_confirmed();

-- 4) Chặn người bán tự nâng quyền hoặc tự đổi cấu hình ------------------------
create or replace function public.guard_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return new; end if;               -- máy chủ / SQL Editor
  if public.is_admin() then
    if auth.uid() = old.id and (new.role <> old.role or new.trang_thai = 'khoa') then
      raise exception 'Không thể tự khóa hoặc tự bỏ quyền quản trị của chính mình';
    end if;
    return new;
  end if;
  if new.role <> old.role or new.trang_thai <> old.trang_thai or new.cfg <> old.cfg
     or new.email <> old.email or new.ghi_chu <> old.ghi_chu or new.id <> old.id then
    raise exception 'Bạn chỉ được sửa tên hộ kinh doanh của mình';
  end if;
  return new;
end $$;

drop trigger if exists guard_profile on public.profiles;
create trigger guard_profile before update on public.profiles
  for each row execute function public.guard_profile();

-- 5) Phân quyền theo dòng (RLS) ----------------------------------------------
alter table public.profiles enable row level security;
alter table public.so_lieu  enable row level security;
alter table public.he_thong enable row level security;

drop policy if exists "doc ho so" on public.profiles;
create policy "doc ho so" on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());
drop policy if exists "sua ho so" on public.profiles;
create policy "sua ho so" on public.profiles for update to authenticated
  using (id = auth.uid() or public.is_admin()) with check (id = auth.uid() or public.is_admin());

drop policy if exists "doc so" on public.so_lieu;
create policy "doc so" on public.so_lieu for select to authenticated
  using ((user_id = auth.uid() and public.dang_hoat_dong()) or public.is_admin());
drop policy if exists "them so" on public.so_lieu;
create policy "them so" on public.so_lieu for insert to authenticated
  with check (user_id = auth.uid() and public.dang_hoat_dong());
drop policy if exists "sua so" on public.so_lieu;
create policy "sua so" on public.so_lieu for update to authenticated
  using (user_id = auth.uid() and public.dang_hoat_dong()) with check (user_id = auth.uid());

drop policy if exists "doc he thong" on public.he_thong;
create policy "doc he thong" on public.he_thong for select to authenticated using (true);
drop policy if exists "ghi he thong" on public.he_thong;
create policy "ghi he thong" on public.he_thong for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- 6) Cấp quyền quản trị cho tài khoản đầu tiên ---------------------------------
-- Đăng ký một tài khoản bình thường ở trang người bán, xác nhận mã, rồi chạy (đổi email):
-- update public.profiles set role = 'quan_tri', trang_thai = 'hoat_dong' where email = 'email-cua-ban@vidu.com';

-- 7) Khóa các hàm nội bộ khỏi API công khai (theo cảnh báo bảo mật của Supabase)
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.handle_user_confirmed() from public, anon, authenticated;
revoke execute on function public.guard_profile() from public, anon, authenticated;
revoke execute on function public.is_admin() from public, anon;
revoke execute on function public.dang_hoat_dong() from public, anon;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.dang_hoat_dong() to authenticated;
