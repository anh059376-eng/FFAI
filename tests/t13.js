const {chromium}=require('playwright');
const T=s=>s.replace(/\s+/g,' ');
const O=process.argv[2];
const CAU=['Năm 2026 doanh thu bao nhiêu thì không phải nộp thuế?','Doanh thu bao nhiêu thì bắt buộc dùng hóa đơn điện tử?','Hộ kinh doanh còn nộp thuế khoán không?','Mình bán 2 tỷ/năm thì ghi sổ mẫu nào và khai thuế theo tháng hay quý?'];
(async()=>{const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1366,height:860}});
const errs=[]; p.on('pageerror',e=>errs.push('PAGEERR '+e.message.slice(0,300))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
await p.goto('http://localhost:8765/demo.html',{waitUntil:'networkidle'});
await p.getByText('Đăng ký',{exact:true}).last().click(); await p.waitForTimeout(400);
const f=await p.$$('input'); await f[0].fill('Shop Lan'); await f[1].fill('lan@vidu.com'); await f[2].fill('abc12345'); await f[3].fill('abc12345'); await f[4].check();
await p.getByText('Đăng ký và nhận mã xác nhận').click(); await p.waitForTimeout(800);
const m=T(await p.innerText('body')).match(/(\d{6})/);
for(const i of await p.$$('input')){ if(await i.isVisible() && (await i.inputValue())===''){await i.fill(m[1]);break;} }
await p.getByRole('button',{name:/Xác nhận/}).first().click(); await p.waitForTimeout(6500);
console.log('legal', await p.evaluate(()=>HT.legal.length+' docs, '+doanLuat().length+' đoạn'));
const bb=await p.locator('#petfab').boundingBox(); await p.mouse.click(bb.x+50,bb.y+50); await p.waitForTimeout(500);
for(const c of CAU){ await p.fill('#po',c); await p.press('#po','Enter'); await p.waitForTimeout(400);
  await p.waitForFunction(()=>!document.querySelector('.msg.dang'),{timeout:45000}).catch(()=>console.log('timeout'));
  const ms=await p.$$eval('#pcbody .msg',a=>a.map(x=>x.innerText)); console.log('\nQ:',c,'\nA:',T(ms[ms.length-1]).slice(0,700)); }
await p.screenshot({path:O+'/g1-luat.png'});
await p.evaluate(()=>{location.hash='#hoi-dap'}); await p.waitForTimeout(600); await p.screenshot({path:O+'/g2-hoidap.png'});
console.log('ERRS',errs); await b.close();})();
