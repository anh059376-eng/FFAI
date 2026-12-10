// Sổ Sách AI · Hàm máy chủ "doc-giao-dich"
// Nhận tin nhắn người bán gõ/nói, gọi Gemini để tách thành danh sách giao dịch có cấu trúc.
// Khóa API đọc từ secret "gemini_API" (Supabase → Edge Functions → Secrets), KHÔNG nằm trong trang web.
// AI chỉ ĐỌC và PHÂN LOẠI; mọi phép cộng dồn, cảnh báo ngưỡng vẫn do code thường trong trình duyệt tính.

import { kiemTraLuot } from "./gioi-han.ts";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json; charset=utf-8" } });

// Thử lần lượt; model nào không tồn tại (404) thì sang model sau. Có thể ép model bằng secret GEMINI_MODEL.
// Bản "lite" có hạn mức miễn phí riêng và rộng hơn: dùng khi bản chính báo hết hạn mức (429).
const MODELS = [Deno.env.get("GEMINI_MODEL"), "gemini-3.5-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-flash-lite-latest", "gemini-2.5-flash-lite"].filter(Boolean) as string[];
const HET_HAN_MUC = new Map<string, number>(); // model → thời điểm được thử lại (bỏ qua 15 phút sau khi báo 429)
let MODEL_TOT = ""; // model gọi thành công gần nhất, dùng trước ở lần sau (giữ trong lúc hàm còn "ấm")
const LOAI = ["ban_hang", "nhap_hang", "ca_nhan", "khac"];
const KENH = ["shopee", "tiktok", "lazada", "san_khac", "web", "mxh", "tai_quay", "khac"];
const CHUNG_TU = ["bien_lai_chuyen_khoan", "hoa_don_ban_hang", "hoa_don_mua_hang", "don_hang_san", "tin_nhan", "sao_ke", "khac"];

const HUONG_DAN = `Bạn là bộ đọc giao dịch cho sổ sách của hộ kinh doanh nhỏ ở Việt Nam (người bán online, shop quần áo, quán ăn...).
Đầu vào là tin nhắn người bán tự gõ hoặc nói, viết tắt, có thể không dấu. Hãy tách thành các giao dịch tiền.

Quy tắc:
1. so_tien là số nguyên VND. "k"/"nghìn"/"ngàn" = 1.000; "tr"/"triệu"/"củ" = 1.000.000; "1tr2" = 1.200.000; "2tr5" = 2.500.000; "1.250.000đ" = 1250000.
   Số viết bằng chữ cũng phải đọc: "ba trăm nghìn" = 300000, "một triệu rưỡi" = 1500000, "năm trăm" khi nói về tiền bán hàng = 500000.
   Tin kiểu "e gửi c 280" hay "ck 350" (số 2-3 chữ số không đơn vị) hiểu là nghìn đồng.
2. Nếu có số lượng và đơn giá rõ ràng ("mỗi cái 150k", "150k/cái", "2 áo x 150k") thì so_tien = số lượng × đơn giá.
   Nếu chỉ ghi "bán 2 áo 150k" thì KHÔNG chắc 150k là tổng hay giá mỗi áo: lấy 150000 làm tổng, đặt can_hoi_lai = true.
3. loai: "ban_hang" (tiền bán hàng, khách chuyển khoản/trả tiền đơn), "nhap_hang" (mua hàng/nguyên liệu để bán, chi phí kinh doanh như ship, phí sàn, thuê mặt bằng),
   "ca_nhan" (tiền gia đình cho/vay, ăn uống, chi tiêu riêng, không liên quan kinh doanh), "khac" (không đủ thông tin để biết).
   Tiền người thân gửi ("mẹ gửi 2tr") là ca_nhan. Chuyển khoản không rõ lý do là "khac".
4. Khách trả hàng / hoàn tiền: loai = "ban_hang", so_tien ÂM.
5. tien_mat = true nếu nói rõ tiền mặt / "tm".
6. ngay theo dạng YYYY-MM-DD, tính từ ngày hôm nay được cho. "hôm qua" = hôm nay - 1, "hôm kia" = hôm nay - 2, "dd/mm" là ngày trong năm nay.
   Không có ngày thì dùng hôm nay. Không bao giờ trả ngày trong tương lai.
7. do_tin_cay từ 0 đến 1: chỉ ≥ 0.85 khi cả số tiền và loại đều rõ ràng. Mơ hồ thì thấp hơn và can_hoi_lai = true.
8. Không bịa: dòng không có số tiền thì bỏ qua. Mỗi giao dịch một phần tử. mo_ta lấy nguyên văn đoạn tin tương ứng.
9. ly_do: một câu ngắn tiếng Việt giải thích vì sao đọc như vậy (ví dụ "bán hàng, 2 áo, tổng 300k, tiền mặt"). Không dùng tên mã như ban_hang, khac trong ly_do.
10. kenh: kênh bán/nguồn tiền. "shopee", "tiktok", "lazada" khi nhắc tên sàn; "san_khac" cho sàn khác (Tiki, Sendo...);
   "web" khi là đơn từ website riêng của shop; "mxh" khi bán qua Facebook, Zalo, Instagram, livestream, inbox;
   "tai_quay" khi bán trực tiếp tại cửa hàng / khách lẻ / tiền mặt tại chỗ; "khac" khi không rõ. Chỉ chọn kênh khác "khac" khi có dấu hiệu rõ ràng.
11. nhan: nếu người bán có danh sách "loại riêng" và giao dịch khớp rõ với một loại thì trả đúng tên loại đó, không thì trả "".
12. Nếu đầu vào là ẢNH: đầu tiên xác định chung_tu là loại chứng từ gì:
   "bien_lai_chuyen_khoan" (màn hình chuyển/nhận tiền ngân hàng, ví điện tử), "hoa_don_ban_hang" (hóa đơn shop xuất cho khách),
   "hoa_don_mua_hang" (hóa đơn/phiếu mua hàng, nhập hàng của shop), "don_hang_san" (ảnh đơn hàng / đối soát trên Shopee, TikTok Shop, Lazada),
   "tin_nhan" (ảnh chụp đoạn chat chốt đơn), "sao_ke" (sao kê nhiều dòng), "khac". Ghi mo_ta_anh một câu mô tả ngắn ảnh.
   Biên lai: lấy số tiền giao dịch (KHÔNG lấy số dư, phí, mã giao dịch), chiều tiền (nhận vào = dương, chuyển đi = cân nhắc nhap_hang/ca_nhan), nội dung chuyển khoản, ngày.
   Hóa đơn mua hàng → nhap_hang. Đơn sàn → ban_hang, kenh là sàn tương ứng. Ảnh không phải chứng từ tiền → giao_dich rỗng, chung_tu "khac".`;

const SCHEMA = {
  type: "OBJECT",
  properties: {
    giao_dich: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          ngay: { type: "STRING" },
          so_tien: { type: "INTEGER" },
          loai: { type: "STRING", enum: LOAI },
          tien_mat: { type: "BOOLEAN" },
          mo_ta: { type: "STRING" },
          do_tin_cay: { type: "NUMBER" },
          can_hoi_lai: { type: "BOOLEAN" },
          ly_do: { type: "STRING" },
          kenh: { type: "STRING", enum: KENH },
          nhan: { type: "STRING" },
        },
        required: ["ngay", "so_tien", "loai", "tien_mat", "mo_ta", "do_tin_cay", "can_hoi_lai", "ly_do", "kenh", "nhan"],
      },
    },
    chung_tu: { type: "STRING", enum: CHUNG_TU },
    mo_ta_anh: { type: "STRING" },
  },
  required: ["giao_dich", "chung_tu", "mo_ta_anh"],
};

const isoHomNay = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); // giờ Việt Nam

function kiemTra(g: any, homNay: string) {
  // Không tin hoàn toàn vào AI: chuẩn hóa và chặn giá trị vô lý ở máy chủ.
  const so = Math.round(Number(g?.so_tien));
  if (!Number.isFinite(so) || so === 0 || Math.abs(so) > 50_000_000_000) return null;
  let ngay = typeof g?.ngay === "string" && /^\d{4}-\d{2}-\d{2}$/.test(g.ngay) ? g.ngay : homNay;
  if (ngay > homNay || ngay < String(Number(homNay.slice(0, 4)) - 1) + homNay.slice(4)) ngay = homNay;
  const tc = Math.max(0, Math.min(1, Number(g?.do_tin_cay) || 0));
  return {
    ngay,
    so_tien: so,
    loai: LOAI.includes(g?.loai) ? g.loai : "khac",
    tien_mat: !!g?.tien_mat,
    mo_ta: String(g?.mo_ta ?? "").slice(0, 200),
    do_tin_cay: tc,
    can_hoi_lai: !!g?.can_hoi_lai,
    ly_do: String(g?.ly_do ?? "").slice(0, 200),
    kenh: KENH.includes(g?.kenh) ? g.kenh : "khac",
    nhan: String(g?.nhan ?? "").slice(0, 40),
  };
}

// Khi tên model cố định không còn, hỏi Google danh sách model hiện có và chọn bản "flash".
async function timModel(key: string): Promise<string[]> {
  try {
    const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200", { headers: { "x-goog-api-key": key }, signal: AbortSignal.timeout(8000) });
    if (!r.ok) { console.error("ListModels", r.status, (await r.text()).slice(0, 200)); return []; }
    const ds = ((await r.json())?.models ?? [])
      .filter((m: any) => (m.supportedGenerationMethods ?? []).includes("generateContent"))
      .map((m: any) => String(m.name).replace(/^models\//, ""))
      .filter((n: string) => /flash/.test(n) && !/image|tts|audio|live|exp/.test(n));
    console.log("Model co san:", ds.join(", "));
    return ds.sort((a: string, b: string) => (/lite/.test(a) ? 1 : 0) - (/lite/.test(b) ? 1 : 0) || (/preview/.test(a) ? 1 : 0) - (/preview/.test(b) ? 1 : 0)).slice(0, 4);
  } catch (e) { console.error("ListModels", (e as Error).message); return []; }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  if (req.method !== "POST") return json({ ok: false, loi: "Chỉ nhận POST" }, 405);
  // Chặn gọi tràn lan: người đăng nhập và bản dùng thử đều có giới hạn lượt mỗi ngày (xem gioi-han.ts cùng thư mục).
  const luot = await kiemTraLuot(req, "doc-giao-dich");
  if (!luot.cho) return json({ ok: false, loi: luot.loi, het_luot: true }, 429);

  const key = Deno.env.get("gemini_API") || Deno.env.get("GEMINI_API_KEY");
  if (!key) return json({ ok: false, loi: "Máy chủ chưa có khóa gemini_API" }, 500);

  let body: any;
  try { body = await req.json(); } catch { return json({ ok: false, loi: "Dữ liệu gửi lên không phải JSON" }, 400); }
  const text = String(body?.text ?? "").trim();
  // Ảnh: base64 (không kèm tiền tố data:), tối đa ~4 MB sau mã hóa
  const anh = typeof body?.image === "string" ? body.image.replace(/^data:[^,]+,/, "") : "";
  const mime = /^image\/(jpeg|png|webp|heic|heif)$/.test(body?.mime) ? body.mime : "image/jpeg";
  if (anh.length > 5_500_000) return json({ ok: false, loi: "Ảnh quá lớn" }, 413);
  if (!text && !anh) return json({ ok: false, loi: "Thiếu nội dung" }, 400);
  const loaiRieng = (Array.isArray(body?.loai_rieng) ? body.loai_rieng : []).slice(0, 20)
    .map((x: any) => ({ ten: String(x?.ten ?? "").slice(0, 40), nhom: LOAI.includes(x?.nhom) ? x.nhom : "ban_hang" })).filter((x: any) => x.ten);
  if (text.length > 3000) return json({ ok: false, loi: "Tin quá dài (tối đa 3000 ký tự)" }, 413);
  const homNay = typeof body?.hom_nay === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.hom_nay) ? body.hom_nay : isoHomNay();

  const payload = {
    systemInstruction: { parts: [{ text: HUONG_DAN }] },
    contents: [{ role: "user", parts: [
      { text: `Hôm nay là ${homNay}.` + (loaiRieng.length ? `\nLoại riêng của người bán (tên → nhóm): ${loaiRieng.map((x: any) => `${x.ten} → ${x.nhom}`).join("; ")}` : "") +
        (anh ? `\nĐầu vào là ẢNH chứng từ bên dưới.${text ? " Ghi chú kèm ảnh: " + text : ""}` : `\nTin nhắn:\n${text}`) },
      ...(anh ? [{ inlineData: { mimeType: mime, data: anh } }] : []),
    ] }],
    generationConfig: { temperature: 0, responseMimeType: "application/json", responseSchema: SCHEMA },
  };

  let loiCuoi = "";
  const thu = [...new Set([MODEL_TOT, ...MODELS].filter(Boolean))].filter((m) => (HET_HAN_MUC.get(m) ?? 0) < Date.now());
  if (!thu.length) thu.push(...MODELS);
  let nghiNhanh = true; // thử yêu cầu model nghĩ ít để trả lời nhanh; model không hỗ trợ thì gọi lại bình thường
  let daTim = false;
  for (let i = 0; i < thu.length; i++) {
    const model = thu[i];
    const t0 = Date.now();
    let r: Response;
    try {
      r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify(nghiNhanh && /^gemini-3/.test(model)
          ? { ...payload, generationConfig: { ...payload.generationConfig, thinkingConfig: { thinkingLevel: "low" } } }
          : payload),
        signal: AbortSignal.timeout(anh ? 25000 : 9000),
      });
    } catch (e) { loiCuoi = `${model}: ${(e as Error).message}`; HET_HAN_MUC.set(model, Date.now() + 10 * 60e3); if (MODEL_TOT === model) MODEL_TOT = ""; continue; }
    if (r.status === 404) {
      loiCuoi = `${model}: không có model`;
      if (!daTim) { daTim = true; thu.push(...(await timModel(key)).filter((m) => !thu.includes(m))); }
      continue;
    }
    if (!r.ok) {
      const t = await r.text();
      loiCuoi = `${model}: HTTP ${r.status} ${t.slice(0, 200)}`;
      if (r.status === 400 && nghiNhanh && /^gemini-3/.test(model)) { nghiNhanh = false; i--; continue; }
      if (r.status === 429) { HET_HAN_MUC.set(model, Date.now() + 15 * 60e3); if (MODEL_TOT === model) MODEL_TOT = ""; continue; }
      if (r.status >= 500) continue; // hết hạn mức / lỗi tạm thời: thử model khác
      break;
    }
    const data = await r.json();
    const raw = data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text ?? "").join("") ?? "";
    let out: any;
    try { out = JSON.parse(raw); } catch { loiCuoi = `${model}: AI trả về không phải JSON`; continue; }
    const ds = (Array.isArray(out?.giao_dich) ? out.giao_dich : []).map((g: any) => kiemTra(g, homNay)).filter(Boolean);
    MODEL_TOT = model;
    return json({ ok: true, model, ms: Date.now() - t0, hom_nay: homNay, giao_dich: ds,
      chung_tu: CHUNG_TU.includes(out?.chung_tu) ? out.chung_tu : (anh ? "khac" : "tin_nhan"), mo_ta_anh: String(out?.mo_ta_anh ?? "").slice(0, 200) });
  }
  console.error("doc-giao-dich lỗi:", loiCuoi);
  return json({ ok: false, loi: "Không gọi được Gemini", chi_tiet: loiCuoi }, 502);
});
