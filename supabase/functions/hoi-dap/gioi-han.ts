// Sổ Sách AI · Giới hạn lượt gọi AI (bản giống hệt nhau trong hoi-dap/ và doc-giao-dich/ để deploy từng hàm độc lập).
// - Người đã đăng nhập (token phiên thật): tối đa AI_LUOT_NGUOI lượt/ngày cho mỗi hàm.
// - Bản dùng thử (chỉ có khóa anon công khai): tối đa AI_LUOT_IP lượt/ngày cho mỗi địa chỉ IP,
//   và cả bản dùng thử cộng lại không quá AI_LUOT_DEMO lượt/ngày, để người lạ không đốt hết hạn mức Gemini.
// Bộ đếm nằm ở bảng ai_luot (migration 20261209_gioi_han_ai.sql), chỉ khóa service_role ghi được.
// Nếu bộ đếm lỗi (ví dụ chưa chạy migration) thì cho qua và ghi log, để AI không tắt giữa buổi demo.

const URL_SB = (Deno.env.get("SUPABASE_URL") ?? "").replace(/\/$/, "");
const ANON = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
const SR = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const so = (ten: string, macDinh: number) => { const n = Number(Deno.env.get(ten)); return Number.isFinite(n) && n > 0 ? n : macDinh; };
const GH_NGUOI = so("AI_LUOT_NGUOI", 60), GH_IP = so("AI_LUOT_IP", 20), GH_DEMO = so("AI_LUOT_DEMO", 300);

// Trả về id người dùng nếu token là phiên đăng nhập thật, ngược lại null (bản dùng thử).
async function nguoiDung(token: string): Promise<string | null> {
  if (!token || token === ANON || !URL_SB) return null;
  try {
    const r = await fetch(`${URL_SB}/auth/v1/user`, { headers: { Authorization: `Bearer ${token}`, apikey: ANON || token }, signal: AbortSignal.timeout(5000) });
    if (!r.ok) return null;
    const u = await r.json();
    return typeof u?.id === "string" ? u.id : null;
  } catch { return null; }
}

async function bam(s: string): Promise<string> {
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
  return Array.from(h.slice(0, 8), (b) => b.toString(16).padStart(2, "0")).join(""); // không lưu IP gốc
}

// Tăng bộ đếm; true = còn lượt, false = hết lượt, null = bộ đếm lỗi.
async function tang(khoa: string, gioiHan: number): Promise<boolean | null> {
  if (!URL_SB || !SR) return null;
  try {
    const r = await fetch(`${URL_SB}/rest/v1/rpc/tang_luot_ai`, {
      method: "POST", signal: AbortSignal.timeout(5000),
      headers: { "Content-Type": "application/json", apikey: SR, Authorization: `Bearer ${SR}` },
      body: JSON.stringify({ p_khoa: khoa, p_gioi_han: gioiHan }),
    });
    if (!r.ok) { console.error("tang_luot_ai", r.status, (await r.text()).slice(0, 200)); return null; }
    return (await r.json()) === true;
  } catch (e) { console.error("tang_luot_ai", (e as Error).message); return null; }
}

export type KetQuaLuot = { cho: true; nguoi: string | null; ip_bam: string | null } | { cho: false; loi: string; nguoi: string | null; ip_bam: string | null };

export async function kiemTraLuot(req: Request, ham: string): Promise<KetQuaLuot> {
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "").trim();
  const nguoi = await nguoiDung(token);
  if (nguoi) {
    const ok = await tang(`${ham}:nguoi:${nguoi}`, GH_NGUOI);
    if (ok === false) return { cho: false, nguoi, ip_bam: null, loi: `Hôm nay bạn đã dùng hết ${GH_NGUOI} lượt AI. Bạn vẫn ghi sổ được bằng bộ quy tắc, mai AI mở lại.` };
    return { cho: true, nguoi, ip_bam: null };
  }
  const ip = (req.headers.get("x-forwarded-for") ?? req.headers.get("cf-connecting-ip") ?? "khong-ro").split(",")[0].trim();
  const ip_bam = await bam(ip);
  const okIp = await tang(`${ham}:ip:${ip_bam}`, GH_IP);
  if (okIp === false) return { cho: false, nguoi: null, ip_bam, loi: `Bản dùng thử giới hạn ${GH_IP} lượt AI mỗi ngày. Đăng nhập tài khoản để dùng tiếp.` };
  const okDemo = await tang(`${ham}:demo`, GH_DEMO);
  if (okDemo === false) return { cho: false, nguoi: null, ip_bam, loi: "Bản dùng thử đã hết lượt AI hôm nay. Đăng nhập tài khoản để dùng tiếp." };
  return { cho: true, nguoi: null, ip_bam };
}
