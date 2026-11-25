const {chromium}=require('playwright');
const T=s=>s.replace(/\s+/g,' ');
const O=process.argv[2], BASE=process.argv[3]||'http://localhost:8767/';
(async()=>{const b=await chromium.launch();
for(const [w,theme] of [[1366,'light'],[390,'dark']]){
const p=await b.newPage({viewport:{width:w,height:900},colorScheme:theme});
const errs=[]; p.on('pageerror',e=>errs.push('PAGEERR '+e.message.slice(0,300))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
await p.goto(BASE+'demo.html',{waitUntil:'networkidle'});
await p.getByText('Đăng ký',{exact:true}).last().click(); await p.waitForTimeout(400);
const f=await p.$$('input'); await f[0].fill('Shop Lan'); await f[1].fill('lan'+w+'@vidu.com'); await f[2].fill('abc12345'); await f[3].fill('abc12345'); await f[4].check();
await p.getByText('Đăng ký và nhận mã xác nhận').click(); await p.waitForTimeout(800);
const m=T(await p.innerText('body')).match(/(\d{6})/);
for(const i of await p.$$('input')){ if(await i.isVisible() && (await i.inputValue())===''){await i.fill(m[1]);break;} }
await p.getByRole('button',{name:/Xác nhận/}).first().click(); await p.waitForTimeout(3000);
await p.evaluate(()=>{location.hash='#ket-noi'}); await p.waitForTimeout(600);
await p.screenshot({path:`${O}/sp0-${w}.png`});
const cho0=await p.evaluate(()=>cho().length), n0=await p.evaluate(()=>S.tx.length);
await p.click('[data-act="spbat"]'); await p.waitForTimeout(500);
console.log(w,'khoa:',await p.evaluate(()=>SP.khoa.slice(0,12)),'| on:',await p.evaluate(()=>S.kn.sepay.on));
for(let i=0;i<6;i++){ await p.click('[data-act="spthu"]'); await p.waitForTimeout(30); }
await p.click('[data-act="splay"]'); await p.waitForTimeout(800);
console.log(w,'toast:',await p.$$eval('.toast',a=>a.map(x=>x.innerText).join(' | ')));
console.log(w,'tx +',await p.evaluate(()=>S.tx.length)-n0,'| cho',cho0,'->',await p.evaluate(()=>cho().length));
console.log(w,'moi:',JSON.stringify(await p.evaluate(()=>S.tx.filter(t=>String(t.ma||'').startsWith('sepay:')||/SHOPEE thanh toan/.test(t.mo_ta)).map(t=>[t.mo_ta.slice(0,45),t.so_tien,t.loai,t.tt]))));
// gửi lại cùng giao dịch -> phải bỏ qua
await p.evaluate(()=>{ const t=S.tx.find(t=>String(t.ma||'').startsWith('sepay:')); SP.demoQ.push({id:1,du_lieu:{id:+t.ma.slice(6),gateway:'Vietcombank',transactionDate:'2026-11-23 10:00:00',content:'x',transferType:'in',transferAmount:1}}); });
await p.click('[data-act="splay"]'); await p.waitForTimeout(600);
console.log(w,'dup toast:',await p.$$eval('.toast',a=>a.map(x=>x.innerText).pop()));
console.log(w,'overflow:',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await p.locator('.spcard').scrollIntoViewIfNeeded(); await p.screenshot({path:`${O}/sp1-${w}.png`});
await p.evaluate(()=>{location.hash='#cho-duyet'}); await p.waitForTimeout(600); await p.screenshot({path:`${O}/sp2-${w}.png`});
console.log(w,'ERRS',errs); await p.close(); }
await b.close();})();
