-- Thu hồi quyền gọi các hàm nội bộ (đã chạy trên dự án thật ngày 11/11/2026)
revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.handle_user_confirmed() from public, anon, authenticated;
revoke execute on function public.guard_profile() from public, anon, authenticated;
revoke execute on function public.is_admin() from public, anon;
revoke execute on function public.dang_hoat_dong() from public, anon;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.dang_hoat_dong() to authenticated;
