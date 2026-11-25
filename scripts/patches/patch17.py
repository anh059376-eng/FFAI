# patch17.py · Xuất sổ ra file Excel (.xlsx) có định dạng thay cho CSV trơn.
#  - Sổ doanh thu theo bố cục mẫu S1a-HKD: khối thông tin hộ KD, "Mẫu số S1a-HKD", tiêu đề, kỳ, đơn vị tính,
#    bảng kẻ ô 3 cột bắt buộc (A) (B) (1), ngày là ngày Excel thật, số tiền có phân cách nghìn, số âm màu đỏ,
#    dòng Tổng cộng là công thức SUM, chỗ ký "Người đại diện hộ kinh doanh". Sổ chi phí, đối soát, tổng hợp tháng cùng kiểu.
#  - Trang in A4, vừa 1 trang ngang, lặp dòng tiêu đề bảng, số trang ở chân trang, cố định dòng tiêu đề khi cuộn.
#  - Hồ sơ doanh nghiệp thêm Địa chỉ, Mã số thuế, Người đại diện (điền vào đầu sổ và chỗ ký; trống thì để dòng chấm).
#  - Tự viết file xlsx (zip không nén), không cần thư viện ngoài.
# Áp SAU patch16.  Dùng: python3 patch17.py app.js app.css
import sys, re
p, css_p = sys.argv[1], sys.argv[2]
s = open(p, encoding='utf-8').read()

def thay(cu, moi, ten):
    global s
    assert s.count(cu) == 1, 'không thấy ' + ten + ' (' + str(s.count(cu)) + ')'
    s = s.replace(cu, moi)

# 1) Thay hàm xuatSo (CSV) bằng bản xlsx
i = s.index('function xuatSo(){')
j = s.index('let KN_SEL="";', i)
s = s[:i] + r'''// ---- xuất Excel (.xlsx) có định dạng: tự đóng gói zip, không cần thư viện ----
const XL={
  crcT:(()=>{ const t=new Uint32Array(256); for(let n=0;n<256;n++){ let c=n; for(let k=0;k<8;k++) c=c&1?0xEDB88320^(c>>>1):c>>>1; t[n]=c>>>0; } return t; })(),
  crc(b){ let c=0xFFFFFFFF; for(let i=0;i<b.length;i++) c=XL.crcT[(c^b[i])&255]^(c>>>8); return (c^0xFFFFFFFF)>>>0; },
  zip(files){ const enc=new TextEncoder(), parts=[], cd=[]; let off=0;
    const u16=v=>[v&255,(v>>>8)&255], u32=v=>[v&255,(v>>>8)&255,(v>>>16)&255,(v>>>24)&255];
    for(const [ten,txt] of files){ const n=enc.encode(ten), d=enc.encode(txt), c=XL.crc(d);
      const h=[...u32(0x04034b50),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(d.length),...u32(d.length),...u16(n.length),...u16(0)];
      parts.push(new Uint8Array(h),n,d);
      cd.push(new Uint8Array([...u32(0x02014b50),...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0x21),...u32(c),...u32(d.length),...u32(d.length),...u16(n.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(off)]),n);
      off+=h.length+n.length+d.length; }
    const cdl=cd.reduce((a,x)=>a+x.length,0);
    const end=new Uint8Array([...u32(0x06054b50),...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(cdl),...u32(off),...u16(0)]);
    const all=[...parts,...cd,end], out=new Uint8Array(all.reduce((a,x)=>a+x.length,0)); let p=0; all.forEach(x=>{ out.set(x,p); p+=x.length; }); return out; },
  x:v=>String(v??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,""),
  col:i=>{ let s=""; i++; while(i>0){ const m=(i-1)%26; s=String.fromCharCode(65+m)+s; i=Math.floor((i-1)/26); } return s; },
  ngay:iso=>{ const [y,m,d]=iso.split("-").map(Number); return (Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/864e5; },
  // kiểu ô (thứ tự khớp cellXfs bên dưới)
  S:{td:1,tieude:2,giua_nghieng:3,dau:4,chu:5,ngay:6,so:7,tong_chu:8,tong_so:9,phai_dam:10,phai_nghieng:11,ky_ten:12,ky_ghi:13,chu_thich:14,thuong:15,chu_giua:16,tong_trong:17,ma_cot:18,phai_thuong:19},
  styles(){ const B='<border><left style="thin"><color rgb="FF5B6B82"/></left><right style="thin"><color rgb="FF5B6B82"/></right><top style="thin"><color rgb="FF5B6B82"/></top><bottom style="thin"><color rgb="FF5B6B82"/></bottom><diagonal/></border>';
    const f=(sz,b,i,c)=>`<font>${b?"<b/>":""}${i?"<i/>":""}<sz val="${sz}"/><color rgb="${c||"FF111827"}"/><name val="Times New Roman"/><family val="1"/><charset val="163"/></font>`;
    const al=(h,v,w,ind)=>`<alignment horizontal="${h}" vertical="${v||"center"}"${w?' wrapText="1"':""}${ind?` indent="${ind}"`:""}/>`;
    const xf=(font,fill,bd,num,a)=>`<xf numFmtId="${num}" fontId="${font}" fillId="${fill}" borderId="${bd}" xfId="0"${num?' applyNumberFormat="1"':""} applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1">${a}</xf>`;
    const xfs=[ xf(0,0,0,0,al("general","bottom")),
      xf(1,0,0,0,al("left")), xf(2,0,0,0,al("center")), xf(3,0,0,0,al("center")),
      xf(1,2,1,0,al("center","center",1)), xf(0,0,1,0,al("left","center",1,1)), xf(0,0,1,165,al("center")), xf(0,0,1,164,al("right","center",0,1)),
      xf(1,3,1,0,al("center")), xf(1,3,1,164,al("right","center",0,1)), xf(1,0,0,0,al("right")), xf(3,0,0,0,al("right","center",1)),
      xf(1,0,0,0,al("center")), xf(3,0,0,0,al("center","center",1)), xf(4,0,0,0,al("left","top",1)), xf(0,0,0,0,al("left")),
      xf(0,0,1,0,al("center")), xf(1,3,1,0,al("center")), xf(3,4,1,0,al("center")), xf(3,0,0,0,al("right")) ];
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0;[Red]\\-#,##0;\\-"/><numFmt numFmtId="165" formatCode="dd/mm/yyyy"/></numFmts>
<fonts count="5">${f(12)}${f(12,1)}${f(15,1,0,"FF0B2E6F")}${f(12,0,1)}${f(10,0,1,"FF6B7280")}</fonts>
<fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFDCE8FB"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFF1F5FB"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEEF3FA"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>${B}</borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="${xfs.length}">${xfs.join("")}</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`; },
  // bang: {ten, cot:[độ rộng], dong:[{h, o:[{v, s, f, ngay}]}], gop:["A1:C1"], codinh: số dòng cố định, inLap:"8:9"}
  sheet(b){ const rows=b.dong.map((r,ri)=>{ if(!r) return ""; const cs=(r.o||[]).map((o,ci)=>{ if(!o) return ""; const ref=XL.col(ci)+(ri+1), st=o.s?` s="${o.s}"`:"";
        if(o.f) return `<c r="${ref}"${st}><f>${XL.x(o.f)}</f><v>${o.v||0}</v></c>`;
        if(o.ngay) return `<c r="${ref}"${st}><v>${XL.ngay(o.ngay)}</v></c>`;
        if(typeof o.v==="number") return `<c r="${ref}"${st}><v>${o.v}</v></c>`;
        if(o.v==null||o.v==="") return `<c r="${ref}"${st}/>`;
        return `<c r="${ref}"${st} t="inlineStr"><is><t xml:space="preserve">${XL.x(o.v)}</t></is></c>`; }).join("");
      return `<row r="${ri+1}"${r.h?` ht="${r.h}" customHeight="1"`:""}>${cs}</row>`; }).join("");
    const pane=b.codinh?`<pane ySplit="${b.codinh}" topLeftCell="A${b.codinh+1}" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A${b.codinh+1}" sqref="A${b.codinh+1}"/>`:"";
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
<sheetViews><sheetView workbookViewId="0" showGridLines="0" zoomScale="110">${pane}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/>
<cols>${b.cot.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("")}</cols>
<sheetData>${rows}</sheetData>${b.gop.length?`<mergeCells count="${b.gop.length}">${b.gop.map(g=>`<mergeCell ref="${g}"/>`).join("")}</mergeCells>`:""}
<printOptions horizontalCentered="1"/><pageMargins left="0.6" right="0.5" top="0.6" bottom="0.7" header="0.3" footer="0.3"/>
<pageSetup paperSize="9" orientation="${b.ngang?"landscape":"portrait"}" fitToWidth="1" fitToHeight="0"/>
<headerFooter><oddFooter>&amp;L&amp;"Times New Roman,Italic"&amp;9 ${XL.x((b.chan||"").replace(/&/g,"&&"))}&amp;R&amp;"Times New Roman,Italic"&amp;9Trang &amp;P/&amp;N</oddFooter></headerFooter></worksheet>`; },
  file(b){ const ten=b.ten.replace(/[\[\]:*?\/\\]/g," ").slice(0,31);
    return XL.zip([
      ["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`],
      ["_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`],
      ["docProps/core.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${XL.x(b.tieude||ten)}</dc:title><dc:creator>Sổ Sách AI</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">${new Date().toISOString().slice(0,19)}Z</dcterms:created></cp:coreProperties>`],
      ["xl/workbook.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${XL.x(ten)}" sheetId="1" r:id="rId1"/></sheets>${b.inLap?`<definedNames><definedName name="_xlnm.Print_Titles" localSheetId="0">'${XL.x(ten.replace(/'/g,"''"))}'!$${b.inLap.replace(":",":$")}</definedName></definedNames>`:""}</workbook>`],
      ["xl/_rels/workbook.xml.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
      ["xl/styles.xml",XL.styles()],
      ["xl/worksheets/sheet1.xml",XL.sheet(b)] ]); }
};
function kyKhoang(ky){ const nam=HOM_NAY.getFullYear(), d2=n=>String(n).padStart(2,"0"); let a=1,b=12;
  if(ky.startsWith("q")){ a=3*(+ky[1])-2; b=a+2; } else if(ky.startsWith("t")){ a=b=+ky.slice(1); }
  const cuoi=new Date(nam,b,0).getDate(); return `Từ ngày 01/${d2(a)}/${nam} đến ngày ${cuoi}/${d2(b)}/${nam}`; }
function xuatSo(){ const {nam,ten,ban,nhap,ky}=kySo(), S_=XL.S, c=S.cfg, cham="..............................................";
  const o=(v,s)=>({v,s}), D=[], G=[]; let soCot=3, cot=[14,52,26], tieu="", tenSheet="", bang=[], tongCot=[], dau=[], maCot=null, ngang=false;
  const tong=(arr,k)=>arr.reduce((a,x)=>a+(typeof k==="function"?k(x):x[k]),0);
  if(TAB_SO==="cp"){ tieu="SỔ CHI PHÍ"; tenSheet="Sổ chi phí"; dau=["Ngày tháng","Diễn giải","Số tiền"];
    bang=nhap.map(t=>[{ngay:t.ngay,s:S_.ngay},o(t.mo_ta,S_.chu),o(t.so_tien,S_.so)]); tongCot=[[2,tong(nhap,"so_tien")]]; }
  else if(TAB_SO==="th"){ tieu="BẢNG TỔNG HỢP DOANH THU, CHI PHÍ THEO THÁNG"; tenSheet="Tổng hợp tháng"; soCot=7; cot=[13,17,16,15,15,16,17];
    dau=["Kỳ","Doanh thu","Trong đó qua sàn","Phí sàn","Thuế sàn đã khấu trừ","Chi phí","Lãi gộp"]; const r=theoThang(ky);
    bang=r.map(x=>[o(/^\d{4}-\d{2}$/.test(x.k)?"Tháng "+(+x.k.slice(5))+"/"+x.k.slice(0,4):x.k,S_.chu_giua),o(x.dt,S_.so),o(x.san,S_.so),o(x.phi,S_.so),o(x.thue,S_.so),o(x.cp,S_.so),o(x.lai,S_.so)]);
    tongCot=["dt","san","phi","thue","cp","lai"].map((k,i)=>[i+1,tong(r,k)]); }
  else if(TAB_SO==="dx"){ tieu="BẢNG CHI TIẾT ĐỐI SOÁT DOANH THU"; tenSheet="Đối soát"; soCot=8; cot=[11,12,40,15,16,13,13,15]; ngang=true;
    dau=["Mã","Ngày","Diễn giải","Doanh thu","Nguồn","Phí sàn","Thuế sàn","Thực nhận"];
    bang=ban.map(t=>[o("GD"+String(t.id).padStart(5,"0"),S_.chu_giua),{ngay:t.ngay,s:S_.ngay},o(t.mo_ta,S_.chu),o(t.so_tien,S_.so),o(NGUON[t.nguon]||"",S_.chu_giua),o(t.phi||0,S_.so),o(t.thue||0,S_.so),o(t.so_tien-(t.phi||0)-(t.thue||0),S_.so)]);
    tongCot=[[3,tong(ban,"so_tien")],[5,tong(ban,t=>t.phi||0)],[6,tong(ban,t=>t.thue||0)],[7,tong(ban,t=>t.so_tien-(t.phi||0)-(t.thue||0))]]; }
  else { tieu="SỔ DOANH THU BÁN HÀNG HÓA, DỊCH VỤ"; tenSheet="S1a-HKD"; dau=["Ngày tháng","Giao dịch","Số tiền"]; maCot=["A","B","1"];
    bang=ban.map(t=>[{ngay:t.ngay,s:S_.ngay},o(t.so_tien<0?"Giảm trừ: "+t.mo_ta:t.mo_ta,S_.chu),o(t.so_tien,S_.so)]); tongCot=[[2,tong(ban,"so_tien")]]; }
  const L=XL.col(soCot-1), trai=XL.col(Math.max(0,soCot-2)), dong=a=>D.push(a), gop=g=>G.push(g);
  // khối thông tin hộ KD (trái) + mẫu số (phải)
  const rc=soCot>3?soCot-2:2, giuaTrai=XL.col(rc-1), cotPhai=XL.col(rc);
  dong({h:20,o:[o("HỘ, CÁ NHÂN KINH DOANH: "+(c.ten||cham),S_.td)]}); gop(`A1:${giuaTrai}1`);
  dong({h:20,o:[o("Địa chỉ: "+(c.dia_chi||cham),S_.thuong)]}); gop(`A2:${giuaTrai}2`);
  dong({h:20,o:[o("Mã số thuế: "+(c.mst||cham),S_.thuong)]}); gop(`A3:${giuaTrai}3`);
  if(maCot){ D[0].o[2]=o("Mẫu số S1a-HKD",S_.ky_ten); D[1].o[2]=o("(Kèm theo Thông tư số 152/2025/TT-BTC ngày 31/12/2025)",S_.ky_ghi); D[1].h=20; D[2].h=26; gop("C2:C3"); }
  else { D[0].o[rc]=o("Lập ngày "+vn(HOM_NAY.toISOString().slice(0,10)),S_.phai_nghieng); if(rc<soCot-1) gop(`${cotPhai}1:${L}1`); }
  dong({h:10});
  dong({h:26,o:[o(tieu,S_.tieude)]}); gop(`A5:${L}5`);
  dong({h:19,o:[o(`Kỳ kê khai: ${ten} năm ${nam}`,S_.giua_nghieng)]}); gop(`A6:${L}6`);
  dong({h:18,o:[o(`(${kyKhoang(KY)})`,S_.giua_nghieng)]}); gop(`A7:${L}7`);
  const dv=[]; dv[soCot-1]=o("Đơn vị tính: đồng",S_.phai_nghieng); dong({h:18,o:dv});
  dong({h:30,o:dau.map(x=>o(x,S_.dau))});
  if(maCot) dong({h:17,o:maCot.map(x=>o(x,S_.ma_cot))});
  const hangDau=D.length, b0=D.length+1;
  if(bang.length) bang.forEach(r=>dong({o:r}));
  else { const r=Array.from({length:soCot},(_,i)=>o(i?"":"Không có phát sinh trong kỳ",S_.chu_giua)); dong({o:r}); gop(`A${D.length}:${L}${D.length}`); }
  const b1=D.length, rt=Array.from({length:soCot},()=>o("",S_.tong_trong)); rt[tongCot[0][0]-1]=o("Tổng cộng",S_.tong_chu);
  tongCot.forEach(([ci,v])=>{ rt[ci]={v,f:`SUM(${XL.col(ci)}${b0}:${XL.col(ci)}${b1})`,s:S_.tong_so}; }); dong({h:22,o:rt});
  // chỗ ký (nửa phải)
  const kyTu=soCot>3?XL.col(soCot-3):"B", kyO=soCot>3?soCot-3:1;
  dong({h:12}); let r=D.length+1;
  const kyDong=(v,s,h)=>{ const a=[]; a[kyO]=o(v,s); dong({h,o:a}); gop(`${kyTu}${r}:${L}${r}`); r++; };
  kyDong("Ngày ...... tháng ...... năm ...........",S_.ky_ghi,19);
  kyDong(maCot?"NGƯỜI ĐẠI DIỆN HỘ KINH DOANH/CÁ NHÂN KINH DOANH":"NGƯỜI LẬP",S_.ky_ten,19);
  kyDong(maCot?"(Ký, họ tên, đóng dấu nếu có)":"(Ký, họ tên)",S_.ky_ghi,17);
  dong({h:18}); dong({h:18}); dong({h:18}); r+=3;
  kyDong(c.dai_dien||"",S_.ky_ten,20);
  dong({h:10}); r++;
  const gc=[o(maCot?"Ghi chú: số tiền âm là khoản giảm trừ doanh thu (hoàn tiền, trả hàng). Sổ lập từ các giao dịch đã ghi trong Sổ Sách AI.":"Sổ lập từ các giao dịch đã ghi trong Sổ Sách AI.",S_.chu_thich)]; dong({h:28,o:gc}); gop(`A${r}:${L}${r}`);
  const tenF=(maCot?"so-doanh-thu-S1a-HKD":TAB_SO==="cp"?"so-chi-phi":TAB_SO==="dx"?"doi-soat":"tong-hop-thang")+"-"+bodau(ten).replace(/\s+/g,"-")+"-"+nam+".xlsx";
  const data=XL.file({ten:tenSheet,tieude:tieu,cot,dong:D,gop:G,inLap:`${maCot?hangDau-1:hangDau}:${hangDau}`,chan:(c.ten||"")+" · "+tieu,ngang});
  taiFile(tenF,data,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"); log("Xuất sổ",{so:TAB_SO,ky:ten,dinh_dang:"xlsx"}); }
''' + s[j:]

# 2) Nút xuất
thay('${ic("doc",20)}Xuất Excel (CSV) bảng đang xem</button>', '${ic("doc",20)}Xuất Excel (.xlsx) bảng đang xem</button>', 'nút xuất')

# 3) Hồ sơ doanh nghiệp: địa chỉ, mã số thuế, người đại diện
thay('<input id="ten" type="text" value="${esc(S.cfg.ten)}">',
     '<input id="ten" type="text" value="${esc(S.cfg.ten)}">'
     '<label for="c_dc">Địa chỉ kinh doanh</label><input id="c_dc" type="text" autocomplete="street-address" placeholder="Số nhà, đường, phường/xã, tỉnh/thành" value="${esc(S.cfg.dia_chi||"")}">'
     '<div class="grid g2" style="gap:10px"><div><label for="c_mst">Mã số thuế</label><input id="c_mst" type="text" inputmode="numeric" placeholder="10 hoặc 12 số" value="${esc(S.cfg.mst||"")}"></div>'
     '<div><label for="c_dd">Người đại diện (ký sổ)</label><input id="c_dd" type="text" autocomplete="name" placeholder="Họ và tên" value="${esc(S.cfg.dai_dien||"")}"></div></div>'
     '<p class="sub" style="font-size:.8rem;margin:4px 0 0">Ba mục này in ở đầu sổ S1a-HKD và chỗ ký khi xuất Excel.</p>', 'ô tên hộ')
thay('else if(a.act==="luucd"){ S.cfg.ten=document.getElementById("ten").value.trim()||S.cfg.ten;',
     'else if(a.act==="luucd"){ const _mst=(giaTri("c_mst")||"").replace(/[\\s.]/g,""); if(_mst&&!/^\\d{10}(-?\\d{3})?$|^\\d{12}$/.test(_mst)){ toast("Mã số thuế gồm 10 số (có thể thêm -3 số) hoặc 12 số"); return; } S.cfg.dia_chi=(giaTri("c_dc")||"").trim(); S.cfg.mst=_mst; S.cfg.dai_dien=(giaTri("c_dd")||"").trim(); S.cfg.ten=document.getElementById("ten").value.trim()||S.cfg.ten;',
     'lưu hồ sơ')

# 4) Đầu sổ S1a trên màn hình dùng thông tin thật
thay('<b>Địa chỉ:</b> ......<br><b>Mã số thuế:</b> ......',
     '<b>Địa chỉ:</b> ${esc(S.cfg.dia_chi||"......")}<br><b>Mã số thuế:</b> ${esc(S.cfg.mst||"......")}', 'đầu sổ màn hình')

open(p, 'w', encoding='utf-8').write(s)
print('OK patch17')
