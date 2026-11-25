// ===== Tài khoản: chế độ demo (trong trình duyệt) hoặc Supabase (gửi mail thật) =====
const APP = window.SOSACH_APP || "user";            // "user" | "admin"
const CFG_SB = window.SOSACH_CFG || {};
const CFG_MD = {nganh:"hang_hoa", nguong:1_000_000_000, canh_bao:.8, tu_ghi:.8, nguon:null};
const THUE_NGANH = {hang_hoa:.015, dich_vu:.07, van_tai:.045}; // GTGT + TNCN khấu trừ, cá nhân cư trú (NĐ 117/2025, theo LuatVietnam)
const NGANH = {hang_hoa:"Bán hàng hóa", dich_vu:"Dịch vụ", van_tai:"Vận tải, dịch vụ gắn với hàng hóa"};
const TTK = {cho_xac_nhan:"Chưa xác nhận email", hoat_dong:"Đang hoạt động", khoa:"Đã khóa"};
const TTK_P = {cho_xac_nhan:"p-warn", hoat_dong:"p-ok", khoa:"p-bad"};
let ME = null, HT = null;
const lsGet=(k,d)=>{ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } };
const lsSet=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
const lsDel=k=>{ try{ localStorage.removeItem(k); }catch(e){} };
const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
async function bam(mk,muoi){ const k=await crypto.subtle.importKey("raw",new TextEncoder().encode(mk),"PBKDF2",false,["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({name:"PBKDF2",salt:new TextEncoder().encode(muoi),iterations:120000,hash:"SHA-256"},k,256)); }
const ngauNhien=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const maSo=()=>String(crypto.getRandomValues(new Uint32Array(1))[0]%1000000).padStart(6,"0");
const chuanEmail=e=>String(e||"").trim().toLowerCase();
const emailHopLe=e=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
function kiemMk(mk){ if(String(mk).length<8) return "Mật khẩu cần ít nhất 8 ký tự."; if(!/[A-Za-zÀ-ỹ]/.test(mk)||!/\d/.test(mk)) return "Mật khẩu cần có cả chữ và số."; return ""; }
class LoiTK extends Error{ constructor(msg,code){ super(msg); this.code=code||""; } }

const DEMO = {
  K:{tk:"sosach-v2-tk", ma:"sosach-v2-ma", hop:"sosach-v2-hopthu", ht:"sosach-v2-ht", phien:"sosach-v2-phien-"+APP, so:id=>"sosach-v2-so:"+id},
  async init(){
    const tk=lsGet(this.K.tk,{});
    if(!Object.values(tk).some(a=>a.role==="quan_tri")){ const muoi=ngauNhien(8), id="qt-"+ngauNhien(4);
      tk[id]={id,email:"admin@sosach.vn",ten_ho:"Quản trị hệ thống",role:"quan_tri",trang_thai:"hoat_dong",xac_nhan:true,muoi,bam:await bam("Admin@2026",muoi),tao_luc:new Date().toISOString(),cfg:{}};
      lsSet(this.K.tk,tk); }
    const p=lsGet(this.K.phien,null); if(!p||p.het<Date.now()) return null;
    const a=lsGet(this.K.tk,{})[p.id]; if(!a||a.trang_thai==="khoa"||(APP==="admin"&&a.role!=="quan_tri")){ lsDel(this.K.phien); return null; }
    return this.ho(a); },
  ho(a){ const {bam:_b,muoi:_m,...r}=a; return {...r,cfg:{...CFG_MD,...(a.cfg||{})}}; },
  tim(email){ return Object.values(lsGet(this.K.tk,{})).find(a=>a.email===email); },
  luuTK(a){ const tk=lsGet(this.K.tk,{}); tk[a.id]=a; lsSet(this.K.tk,tk); },
  async guiMa(email,loai){ const ds=lsGet(this.K.ma,{}), cu=ds[email+"|"+loai];
    if(cu&&Date.now()-cu.gui<60e3) throw new LoiTK(`Vui lòng đợi ${Math.ceil((60e3-(Date.now()-cu.gui))/1000)} giây rồi gửi lại.`,"cho");
    const ma=maSo(); ds[email+"|"+loai]={bam:await bam(ma,email),het:Date.now()+10*60e3,gui:Date.now(),sai:0}; lsSet(this.K.ma,ds);
    const hop=lsGet(this.K.hop,[]); hop.unshift({den:email,luc:new Date().toLocaleString("vi-VN"),tieu_de:loai==="dang_ky"?"Mã xác nhận đăng ký Sổ Sách AI":"Mã đặt lại mật khẩu Sổ Sách AI",ma}); lsSet(this.K.hop,hop.slice(0,30)); },
  async kiemMa(email,loai,ma){ const ds=lsGet(this.K.ma,{}), r=ds[email+"|"+loai];
    if(!r) throw new LoiTK("Chưa có mã nào được gửi tới email này. Bấm Gửi lại mã.");
    if(r.het<Date.now()) throw new LoiTK("Mã đã hết hạn (10 phút). Bấm Gửi lại mã.");
    if(r.sai>=5) throw new LoiTK("Nhập sai quá 5 lần. Bấm Gửi lại mã để nhận mã mới.");
    if(await bam(String(ma).trim(),email)!==r.bam){ r.sai++; lsSet(this.K.ma,ds); throw new LoiTK(`Mã không đúng. Còn ${5-r.sai} lần thử.`); }
    delete ds[email+"|"+loai]; lsSet(this.K.ma,ds); },
  async dangKy({email,mk,ten}){ if(this.tim(email)?.trang_thai&&this.tim(email).xac_nhan) throw new LoiTK("Email này đã có tài khoản. Hãy đăng nhập hoặc dùng Quên mật khẩu.");
    const muoi=ngauNhien(8), cu=this.tim(email), id=cu?cu.id:"u-"+ngauNhien(6);
    this.luuTK({id,email,ten_ho:ten,role:"nguoi_ban",trang_thai:"cho_xac_nhan",xac_nhan:false,muoi,bam:await bam(mk,muoi),tao_luc:cu?.tao_luc||new Date().toISOString(),cfg:{}});
    await this.guiMa(email,"dang_ky"); },
  async guiLai(email,loai){ if(!this.tim(email)) return; await this.guiMa(email,loai); },
  async xacNhan(email,ma){ await this.kiemMa(email,"dang_ky",ma); const a=this.tim(email); a.xac_nhan=true; if(a.trang_thai==="cho_xac_nhan") a.trang_thai="hoat_dong"; this.luuTK(a); return this.moPhien(a); },
  moPhien(a){ a.dang_nhap_cuoi=new Date().toISOString(); this.luuTK(a); lsSet(this.K.phien,{id:a.id,het:Date.now()+7*864e5}); return this.ho(a); },
  async dangNhap(email,mk){ const a=this.tim(email);
    if(!a||await bam(mk,a.muoi)!==a.bam) throw new LoiTK("Email hoặc mật khẩu không đúng.");
    if(!a.xac_nhan) throw new LoiTK("Tài khoản chưa xác nhận email.","chua_xac_nhan");
    if(a.trang_thai==="khoa") throw new LoiTK("Tài khoản đã bị khóa. Liên hệ quản trị viên.","khoa");
    if(APP==="admin"&&a.role!=="quan_tri") throw new LoiTK("Tài khoản này không có quyền quản trị.","khong_quyen");
    return this.moPhien(a); },
  async quenMk(email){ const a=this.tim(email); if(a) await this.guiMa(email,"quen"); },
  async datLaiMk(email,ma,mk){ await this.kiemMa(email,"quen",ma); const a=this.tim(email); a.muoi=ngauNhien(8); a.bam=await bam(mk,a.muoi); if(!a.xac_nhan){ a.xac_nhan=true; if(a.trang_thai==="cho_xac_nhan") a.trang_thai="hoat_dong"; } this.luuTK(a); },
  async doiMk(cu,moi){ const a=lsGet(this.K.tk,{})[ME.id]; if(await bam(cu,a.muoi)!==a.bam) throw new LoiTK("Mật khẩu hiện tại không đúng."); a.muoi=ngauNhien(8); a.bam=await bam(moi,a.muoi); this.luuTK(a); },
  async dangXuat(){ lsDel(this.K.phien); },
  async taiSo(){ return lsGet(this.K.so(ME.id),null); },
  luuSo(s){ lsSet(this.K.so(ME.id),s); },
  async taiHT(){ return lsGet(this.K.ht,null); },
  async luuHT(h){ lsSet(this.K.ht,h); },
  async dsTaiKhoan(){ return Object.values(lsGet(this.K.tk,{})).map(a=>this.ho(a)).sort((x,y)=>(y.tao_luc||"").localeCompare(x.tao_luc||"")); },
  async capNhatTK(id,patch){ const tk=lsGet(this.K.tk,{}); if(!tk[id]) throw new LoiTK("Không tìm thấy tài khoản."); Object.assign(tk[id],patch); lsSet(this.K.tk,tk); },
  async soLieuCua(id){ return lsGet(this.K.so(id),null); },
  hopThu(email){ return lsGet(this.K.hop,[]).filter(m=>!email||m.den===email); }
};

let SB=null;
const SUPA = {
  async init(){
    if(!window.supabase){ await new Promise((ok,loi)=>{ const s=document.createElement("script"); s.src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"; s.onload=ok; s.onerror=()=>loi(new Error("Không tải được thư viện Supabase")); document.head.appendChild(s); }); }
    SB=window.supabase.createClient(CFG_SB.supabaseUrl,CFG_SB.supabaseAnonKey,{auth:{persistSession:true,storageKey:"sosach-sb-"+APP}});
    const {data}=await SB.auth.getSession(); if(!data.session) return null;
    try{ return await this.hoSo(data.session.user); }catch(e){ await SB.auth.signOut(); return null; } },
  loi(e){ const m=(e&&e.message)||String(e); const map=[[/Invalid login credentials/i,"Email hoặc mật khẩu không đúng."],[/Email not confirmed/i,"Tài khoản chưa xác nhận email."],[/User already registered/i,"Email này đã có tài khoản. Hãy đăng nhập hoặc dùng Quên mật khẩu."],[/expired|invalid/i,"Mã không đúng hoặc đã hết hạn."],[/rate limit|security purposes/i,"Gửi quá nhiều lần. Vui lòng đợi một lúc rồi thử lại."],[/Password should be/i,"Mật khẩu chưa đủ mạnh theo cấu hình máy chủ."]];
    for(const [r,v] of map) if(r.test(m)) return new LoiTK(v,/not confirmed/i.test(m)?"chua_xac_nhan":""); return new LoiTK(m); },
  async hoSo(user){ const {data,error}=await SB.from("profiles").select("*").eq("id",user.id).single(); if(error) throw this.loi(error);
    if(data.trang_thai==="khoa"){ await SB.auth.signOut(); throw new LoiTK("Tài khoản đã bị khóa. Liên hệ quản trị viên.","khoa"); }
    if(APP==="admin"&&data.role!=="quan_tri"){ await SB.auth.signOut(); throw new LoiTK("Tài khoản này không có quyền quản trị.","khong_quyen"); }
    return {...data,xac_nhan:!!user.email_confirmed_at,cfg:{...CFG_MD,...(data.cfg||{})}}; },
  async dangKy({email,mk,ten}){ const {error}=await SB.auth.signUp({email,password:mk,options:{data:{ten_ho:ten}}}); if(error) throw this.loi(error); },
  async guiLai(email,loai){ const r=loai==="dang_ky"?await SB.auth.resend({type:"signup",email}):await SB.auth.resetPasswordForEmail(email); if(r.error) throw this.loi(r.error); },
  async xacNhan(email,ma){ let r=await SB.auth.verifyOtp({email,token:String(ma).trim(),type:"email"}); if(r.error) r=await SB.auth.verifyOtp({email,token:String(ma).trim(),type:"signup"}); if(r.error) throw this.loi(r.error); return this.sauDangNhap(r.data.user); },
  async sauDangNhap(user){ const me=await this.hoSo(user); await SB.from("profiles").update({dang_nhap_cuoi:new Date().toISOString()}).eq("id",user.id); return me; },
  async dangNhap(email,mk){ const {data,error}=await SB.auth.signInWithPassword({email,password:mk}); if(error) throw this.loi(error); return this.sauDangNhap(data.user); },
  async quenMk(email){ const {error}=await SB.auth.resetPasswordForEmail(email); if(error) throw this.loi(error); },
  async datLaiMk(email,ma,mk){ const r=await SB.auth.verifyOtp({email,token:String(ma).trim(),type:"recovery"}); if(r.error) throw this.loi(r.error); const u=await SB.auth.updateUser({password:mk}); if(u.error) throw this.loi(u.error); await SB.auth.signOut(); },
  async doiMk(cu,moi){ const r=await SB.auth.signInWithPassword({email:ME.email,password:cu}); if(r.error) throw new LoiTK("Mật khẩu hiện tại không đúng."); const u=await SB.auth.updateUser({password:moi}); if(u.error) throw this.loi(u.error); },
  async dangXuat(){ await SB.auth.signOut(); },
  async taiSo(){ const {data}=await SB.from("so_lieu").select("data").eq("user_id",ME.id).maybeSingle(); return data?data.data:null; },
  _t:null, luuSo(s){ clearTimeout(this._t); const snap=JSON.parse(JSON.stringify(s)), uid=ME.id; this._t=setTimeout(async()=>{ const {error}=await SB.from("so_lieu").upsert({user_id:uid,data:snap,cap_nhat:new Date().toISOString()}); if(error) toast("Chưa lưu được lên máy chủ: "+error.message); },800); },
  async taiHT(){ const {data}=await SB.from("he_thong").select("value").eq("khoa","chung").maybeSingle(); return data?data.value:null; },
  async luuHT(h){ const {error}=await SB.from("he_thong").upsert({khoa:"chung",value:h}); if(error) throw this.loi(error); },
  async dsTaiKhoan(){ const {data,error}=await SB.from("profiles").select("*").order("tao_luc",{ascending:false}); if(error) throw this.loi(error); return data.map(a=>({...a,cfg:{...CFG_MD,...(a.cfg||{})}})); },
  async capNhatTK(id,patch){ const {error}=await SB.from("profiles").update(patch).eq("id",id); if(error) throw this.loi(error); },
  async soLieuCua(id){ const {data}=await SB.from("so_lieu").select("data").eq("user_id",id).maybeSingle(); return data?data.data:null; },
  hopThu(){ return []; }
};
const AUTH = (CFG_SB.supabaseUrl&&CFG_SB.supabaseAnonKey)?SUPA:DEMO;
const LA_DEMO = AUTH===DEMO;
function moiHT(){ return {tk:JSON.parse(JSON.stringify(TK_MD)),legal:[],log:[]}; }
