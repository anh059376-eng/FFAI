const {chromium}=require('playwright');
const T=s=>s.replace(/\s+/g,' ');
const O=process.argv[2];
(async()=>{const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1366,height:860}});
const errs=[]; p.on('pageerror',e=>errs.push('PAGEERR '+e.message.slice(0,300))); p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
await p.goto('http://localhost:8765/demo.html',{waitUntil:'networkidle'});
await p.getByText('Đăng ký',{exact:true}).last().click(); await p.waitForTimeout(400);
const f=await p.$$('input'); await f[0].fill('Shop Thời Trang Lan'); await f[1].fill('lan@vidu.com'); await f[2].fill('abc12345'); await f[3].fill('abc12345'); await f[4].check();
await p.getByText('Đăng ký và nhận mã xác nhận').click(); await p.waitForTimeout(800);
const m=T(await p.innerText('body')).match(/(\d{6})/);
for(const i of await p.$$('input')){ if(await i.isVisible() && (await i.inputValue())===''){await i.fill(m[1]);break;} }
await p.getByRole('button',{name:/Xác nhận/}).first().click();
await p.waitForTimeout(7000);
console.log('foot', await p.locator('.foot').count(), 'FFAI text', (await p.innerText('body')).includes('Đội FFAI'));
await p.screenshot({path:O+'/c1-sang.png'});
// mở Bé Sổ
const bb=await p.locator('#petfab').boundingBox(); await p.mouse.click(bb.x+50,bb.y+50); await p.waitForTimeout(600);
await p.screenshot({path:O+'/c2-pet-mo.png'});
await p.fill('#po','Bán trên Shopee có bị trừ thuế không, bao nhiêu phần trăm?'); await p.press('#po','Enter');
await p.waitForTimeout(500); console.log('dang', await p.locator('.msg.dang').count(), await p.evaluate(()=>document.getElementById('petfab').className));
await p.waitForFunction(()=>!document.querySelector('.msg.dang'),{timeout:40000}).catch(()=>console.log('timeout'));
await p.waitForTimeout(400);
console.log('TL1', T(await p.locator('#pcbody').innerText()).slice(-500));
await p.fill('#po','Làm sao đổi ngưỡng cảnh báo doanh thu?'); await p.press('#po','Enter');
await p.waitForFunction(()=>!document.querySelector('.msg.dang'),{timeout:40000}).catch(()=>console.log('timeout'));
await p.waitForTimeout(400); console.log('TL2', T(await p.locator('#pcbody').innerText()).slice(-400));
await p.screenshot({path:O+'/c3-pet-tl.png'});
// Trợ lý không có đoạn chat của Bé Sổ
await p.evaluate(()=>{location.hash='#tro-ly'}); await p.waitForTimeout(600);
const main=await p.locator('main').innerText().catch(()=>'' ); console.log('troly co cau hoi?', main.includes('Shopee có bị trừ thuế'));
// sang/tối
await p.locator('[data-act="petdong"]').click().catch(()=>{});
await p.locator('aside [data-act="doitheme"]').first().click(); await p.waitForTimeout(500);
console.log('theme', await p.evaluate(()=>document.documentElement.dataset.theme));
await p.screenshot({path:O+'/c4-toi.png'});
// cỡ chữ
await p.evaluate(()=>{location.hash='#cai-dat'}); await p.waitForTimeout(500);
await p.locator('details[data-k="giao-dien"] summary').click(); await p.waitForTimeout(300);
await p.locator('[data-gdfs="1.25"]').click(); await p.waitForTimeout(400);
console.log('fs', await p.evaluate(()=>getComputedStyle(document.body).fontSize));
await p.screenshot({path:O+'/c5-caidat-chu-lon.png'});
await p.locator('[data-gdtheme="light"]').click(); await p.waitForTimeout(300);
console.log('theme2', await p.evaluate(()=>document.documentElement.dataset.theme), 'overflow', await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await p.locator('[data-gdfs="1"]').click(); await p.waitForTimeout(300);
// mobile
await p.setViewportSize({width:390,height:844}); await p.waitForTimeout(500);
console.log('mobile overflow', await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await p.screenshot({path:O+'/c6-mobile.png'});
console.log('ERRS',errs); await b.close();})();
