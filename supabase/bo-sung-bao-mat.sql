-- 7) Khóa các hàm nội bộ khỏi API công khai (theo cảnh báo bảo mật của Supabase)
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.handle_user_confirmed() from public, anon, authenticated;
revoke execute on function public.guard_profile() from public, anon, authenticated;
revoke execute on function public.is_admin() from public, anon;
revoke execute on function public.dang_hoat_dong() from public, anon;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.dang_hoat_dong() to authenticated;
