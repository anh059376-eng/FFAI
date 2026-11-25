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
await p.evaluate(()=>{location.hash='#ket-noi'}); await p.waitForTimeout(800);
await p.screenshot({path:`${O}/nh1-${w}.png`,fullPage:true});
console.log(w,'logo:',await p.$$eval('.mono-logo img',a=>a.map(i=>i.naturalWidth+':'+i.getAttribute('src').split('/').pop())));
console.log(w,'overflow:',await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),'ERRS',errs); await p.close(); }
await b.close();})();
