// Nhận webhook biến động số dư từ SePay (https://developer.sepay.vn/en/sepay-webhooks/tich-hop-webhook)
// Cấu hình phía SePay: URL = https://<project>.supabase.co/functions/v1/sepay-webhook
// Chứng thực: API Key -> header "Authorization: Apikey <khóa lấy trong Sổ Sách AI>"
// Hàm chỉ LƯU giao dịch vào bảng sepay_gd; web của người bán tự lấy về và đưa qua luồng Chờ duyệt.
import { createClient } from "jsr:@supabase/supabase-js@2";

const SB = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});
const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method !== "POST") return json({ success: false, error: "Chỉ nhận POST" }, 405);
  const auth = req.headers.get("authorization") || "";
  const m = auth.match(/^Apikey\s+(\S+)$/i);
  if (!m) return json({ success: false, error: "Thiếu header Authorization: Apikey ..." }, 401);
  const { data: k } = await SB.from("sepay_khoa").select("user_id").eq("khoa", m[1]).maybeSingle();
  if (!k) return json({ success: false, error: "Khóa không đúng" }, 401);

  let p: Record<string, unknown>;
  try { p = await req.json(); } catch { return json({ success: false, error: "Body không phải JSON" }, 400); }
  const id = Number(p.id), tien = Number(p.transferAmount);
  if (!Number.isFinite(id) || !Number.isFinite(tien) || !["in", "out"].includes(String(p.transferType)))
    return json({ success: false, error: "Thiếu id, transferAmount hoặc transferType" }, 400);

  const du_lieu = {
    id, gateway: String(p.gateway ?? "").slice(0, 60), transactionDate: String(p.transactionDate ?? "").slice(0, 25),
    accountNumber: String(p.accountNumber ?? "").slice(-4), // chỉ giữ 4 số cuối
    content: String(p.content ?? "").slice(0, 300), description: String(p.description ?? "").slice(0, 300),
    transferType: String(p.transferType), transferAmount: Math.round(Math.abs(tien)),
    referenceCode: String(p.referenceCode ?? "").slice(0, 60), code: p.code == null ? null : String(p.code).slice(0, 60),
  };
  // trùng id (SePay gửi lại) thì bỏ qua nhưng vẫn trả success để SePay không gửi tiếp
  const { error } = await SB.from("sepay_gd").upsert({ user_id: k.user_id, sepay_id: id, du_lieu },
    { onConflict: "user_id,sepay_id", ignoreDuplicates: true });
  if (error) return json({ success: false, error: "Lưu thất bại" }, 500);
  return json({ success: true });
});
