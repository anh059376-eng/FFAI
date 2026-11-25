-- Bảng nhận biến động số dư qua webhook SePay (đã chạy trên dự án thật ngày 23/11/2026)
create table if not exists public.sepay_khoa(
  user_id uuid primary key references auth.users(id) on delete cascade,
  khoa text not null unique,
  tao_luc timestamptz not null default now());
alter table public.sepay_khoa enable row level security;
create policy "doc khoa sepay" on public.sepay_khoa for select using (user_id = auth.uid());

create table if not exists public.sepay_gd(
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  sepay_id bigint not null,
  du_lieu jsonb not null,
  nhan_luc timestamptz not null default now(),
  da_nhan boolean not null default false,
  unique(user_id, sepay_id));
alter table public.sepay_gd enable row level security;
create policy "doc gd sepay" on public.sepay_gd for select using (user_id = auth.uid() and dang_hoat_dong());
create policy "danh dau gd sepay" on public.sepay_gd for update using (user_id = auth.uid() and dang_hoat_dong()) with check (user_id = auth.uid());
create index if not exists sepay_gd_cho on public.sepay_gd(user_id) where not da_nhan;
revoke insert, delete on public.sepay_gd from anon, authenticated;
revoke update on public.sepay_gd from anon, authenticated;
grant update (da_nhan) on public.sepay_gd to authenticated;
revoke insert, update, delete on public.sepay_khoa from anon, authenticated;

create or replace function public.tao_khoa_sepay(lam_moi boolean default false) returns text
language plpgsql security definer set search_path = public as $$
declare k text;
begin
  if auth.uid() is null then raise exception 'Chưa đăng nhập'; end if;
  select khoa into k from sepay_khoa where user_id = auth.uid();
  if k is null or lam_moi then
    k := 'ssai_' || replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', '');
    insert into sepay_khoa(user_id, khoa) values (auth.uid(), k)
      on conflict (user_id) do update set khoa = excluded.khoa, tao_luc = now();
  end if;
  return k;
end $$;
revoke all on function public.tao_khoa_sepay(boolean) from public, anon;
grant execute on function public.tao_khoa_sepay(boolean) to authenticated;
