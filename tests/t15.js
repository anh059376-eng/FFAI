const {chromium}=require('playwright');
const T=s=>s.replace(/\s+/g,' ');
const O=process.argv[2], BASE='http://localhost:8765/';
(async()=>{const b=await chromium.launch();
for(const [w,theme] of [[1366,'light'],[390,'dark']]){
const p=await b.newPage({viewport:{width:w,height:900},colorScheme:theme});
const errs=[]; p.on('pageerror',e=>errs.push('PAGEERR '+e.message.slice(0,300))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
p.on('response',r=>{ if(r.status()>=400) errs.push(r.status()+' '+r.url()); });
await p.goto(BASE+'demo.html',{waitUntil:'networkidle'});
await p.getByText('Đăng ký',{exact:true}).last().click(); await p.waitForTimeout(400);
const f=await p.$$('input'); await f[0].fill('Shop Lan'); await f[1].fill('lv'+w+'@vidu.com'); await f[2].fill('abc12345'); await f[3].fill('abc12345'); await f[4].check();
await p.getByText('Đăng ký và nhận mã xác nhận').click(); await p.waitForTimeout(800);
const m=T(await p.innerText('body')).match(/(\d{6})/);
for(const i of await p.$$('input')){ if(await i.isVisible() && (await i.inputValue())===''){await i.fill(m[1]);break;} }
await p.getByRole('button',{name:/Xác nhận/}).first().click(); await p.waitForTimeout(2500);
console.log(w,'pet src truoc:',await p.$eval('#petfab img',i=>i.getAttribute('src')));
await p.evaluate(()=>{location.hash='#cai-dat'}); await p.waitForTimeout(500);
await p.click('details[data-k="linh-vat"] summary'); await p.waitForTimeout(300);
await p.locator('details[data-k="linh-vat"]').scrollIntoViewIfNeeded();
await p.click('[data-lv="bekl"]'); await p.waitForTimeout(900);
console.log(w,'pet src sau:',await p.$eval('#petfab img',i=>i.getAttribute('src')),'| cfg.lv',await p.evaluate(()=>S.cfg.lv));
await p.locator('details[data-k="linh-vat"]').scrollIntoViewIfNeeded(); await p.screenshot({path:`${O}/lv1-${w}.png`});
await p.reload({waitUntil:'networkidle'}); await p.waitForTimeout(2500);
console.log(w,'sau reload:',await p.$eval('#petfab img',i=>i.getAttribute('src')).catch(()=>'khong co petfab'));
console.log(w,'thieu anh:',await p.evaluate(async()=>{ const ds=['ngoi','dung','dibo','chay','vaytay','nhay','vui','ngac','tomo','xoay','gian','ngu','buon']; const out=[]; for(const lv of ['dino','kylan','caheo','koala','mulen','bekl']) for(const n of ds){ const r=await fetch(`assets/${lv}/${n}.webp`); if(!r.ok) out.push(lv+'/'+n);} return out; }));
await p.evaluate(()=>petFx('gian',3000,'Hứ!')); await p.waitForTimeout(300); await p.screenshot({path:`${O}/lv2-${w}.png`});
console.log(w,'overflow:',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'ERRS',errs); await p.close(); }
await b.close();})();
