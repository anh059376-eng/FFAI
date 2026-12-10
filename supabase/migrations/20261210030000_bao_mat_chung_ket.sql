-- Sổ Sách AI · Bảo mật bổ sung trước chung kết (10/12/2026)

-- (1) Nhật ký quản trị: tách khỏi dòng 'chung' (mọi người bán đọc được) sang dòng 'nhat_ky' chỉ quản trị viên đọc.
insert into public.he_thong(khoa, value)
select 'nhat_ky', jsonb_build_object('log', coalesce(value->'log', '[]'::jsonb))
from public.he_thong where khoa = 'chung'
on conflict (khoa) do nothing;
update public.he_thong set value = value - 'log' where khoa = 'chung';
drop policy if exists "doc he thong" on public.he_thong;
create policy "doc he thong" on public.he_thong for select to authenticated
  using (khoa <> 'nhat_ky' or public.is_admin());

-- (2) Bảo mật 2 lớp kiểm ở cơ sở dữ liệu: tài khoản đã bật ứng dụng xác thực thì phiên phải ở mức aal2
--     (đã nhập mã 6 số) mới đọc/ghi được dữ liệu. Tài khoản chưa bật 2 lớp không bị ảnh hưởng.
create or replace function public.du_xac_thuc() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce(auth.jwt()->>'aal', 'aal1') = 'aal2'
      or not exists (select 1 from auth.mfa_factors f where f.user_id = auth.uid() and f.status = 'verified');
$$;
revoke all on function public.du_xac_thuc() from public, anon;
grant execute on function public.du_xac_thuc() to authenticated;

drop policy if exists "can 2 lop" on public.profiles;
create policy "can 2 lop" on public.profiles as restrictive for all to authenticated
  using (public.du_xac_thuc()) with check (public.du_xac_thuc());
drop policy if exists "can 2 lop" on public.so_lieu;
create policy "can 2 lop" on public.so_lieu as restrictive for all to authenticated
  using (public.du_xac_thuc()) with check (public.du_xac_thuc());
drop policy if exists "can 2 lop" on public.he_thong;
create policy "can 2 lop" on public.he_thong as restrictive for all to authenticated
  using (public.du_xac_thuc()) with check (public.du_xac_thuc());
drop policy if exists "can 2 lop" on public.sepay_gd;
create policy "can 2 lop" on public.sepay_gd as restrictive for all to authenticated
  using (public.du_xac_thuc()) with check (public.du_xac_thuc());
drop policy if exists "can 2 lop" on public.sepay_khoa;
create policy "can 2 lop" on public.sepay_khoa as restrictive for all to authenticated
  using (public.du_xac_thuc()) with check (public.du_xac_thuc());

-- (3) Chống 2 thiết bị ghi đè sổ: chỉ lưu khi bản trên máy chủ đúng là bản thiết bị này đã tải về
--     (so cột cap_nhat). Nếu thiết bị khác vừa lưu, trả ok=false để web tải bản mới nhất.
create or replace function public.luu_so(p_data jsonb, p_cu text) returns jsonb
language plpgsql security invoker set search_path = public as $$
declare cu timestamptz; co boolean; moi timestamptz := clock_timestamp();
begin
  if auth.uid() is null then raise exception 'Chưa đăng nhập'; end if;
  select cap_nhat, true into cu, co from so_lieu where user_id = auth.uid() for update;
  if co then
    if p_cu is null or cu is distinct from p_cu::timestamptz then
      return jsonb_build_object('ok', false, 'cap_nhat', cu);
    end if;
    update so_lieu set data = p_data, cap_nhat = moi where user_id = auth.uid();
  else
    insert into so_lieu(user_id, data, cap_nhat) values (auth.uid(), p_data, moi);
  end if;
  return jsonb_build_object('ok', true, 'cap_nhat', moi);
end $$;
revoke all on function public.luu_so(jsonb, text) from public, anon;
grant execute on function public.luu_so(jsonb, text) to authenticated;
