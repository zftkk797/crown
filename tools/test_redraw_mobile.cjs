/* Private local browser visual acceptance. No persistent user save or external network. */
const {chromium}=require('playwright'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const media={'.html':'text/html;charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=http.createServer((req,res)=>{const rel=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\//,'')||'index.html',f=path.resolve(root,rel);if(!f.startsWith(root+'/')||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':media[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const port=server.address().port;
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 try{
 const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 const errors=[],failed=[];page.on('pageerror',e=>errors.push(String(e)));page.on('response',r=>{if(r.status()>=400&&r.url().startsWith('http://127.0.0.1'))failed.push(r.url())});
 let release;const held=new Promise(r=>release=r);let hold=true;
 await page.route('**/*',async route=>{let url=route.request().url();if(!url.startsWith('http://127.0.0.1:'+port))return route.abort();if(hold&&route.request().resourceType()==='fetch'&&url.includes('/n/'))await held;await route.continue()});
 await page.goto('http://127.0.0.1:'+port+'/index.html',{waitUntil:'domcontentloaded'});await page.waitForFunction(()=>!!window.HERO3&&typeof begin==='function');
 await page.evaluate(()=>{NW.shop=1;begin('bell','驗收測試',3,0);V='fun';FN={k:'shop'};MT='cos';CV=20;CG=0;render()});
 await page.getByRole('heading',{name:'冰雪禮裝',exact:true}).waitFor();
 const shop=page.locator('.cosv .mecard svg.hero3').first();
 assert(await shop.locator('.n3f image[href*="b-cost-020-f"]').count());assert(await shop.locator('.n3f image[href*="drawn-hats-"]').count());
 await page.waitForTimeout(700);await page.screenshot({path:'/tmp/redraw-mobile-shop-initial.png'});
 await page.getByRole('button',{name:/進入全身試衣間/}).click();await page.getByRole('heading',{name:'王國試衣間'}).waitFor();
 const stage=page.locator('.cf-stage svg.hero3').first();assert(await stage.locator('.n3f image[href*="b-cost-020-f"]').count());assert(await stage.locator('.n3f image[href*="drawn-hats-"]').count());
 await page.waitForTimeout(400);await page.screenshot({path:'/tmp/redraw-mobile-fit-initial.png'});
 hold=false;release();
 const ready=async()=>{await page.waitForFunction(()=>{const e=document.querySelector('.cf-stage svg.hero3 > svg > image');return e&&/^blob:|^data:/.test(e.getAttribute('href')||'')},null,{timeout:90000});await page.waitForTimeout(300)};
 await ready();await page.screenshot({path:'/tmp/redraw-mobile-fit-loaded.png'});
 for(const [label,key] of [['走路','walk'],['攻擊','atk'],['倒地','down']]){await page.getByRole('button',{name:new RegExp('^'+label)}).click();await ready();await page.locator('.cf-stage').screenshot({path:'/tmp/redraw-mobile-ice-'+key+'.png'});}
 await page.getByRole('button',{name:'站立',exact:true}).click();await page.getByRole('button',{name:'男版',exact:true}).click();await ready();await page.locator('.cf-stage').screenshot({path:'/tmp/redraw-mobile-ice-male.png'});
 // Horned race and winged race use actual heads. Case selection through real UI.
 const races=await page.evaluate(()=>[RC.horn.n,RC.fin.n]);for(const [i,name] of races.entries()){await page.getByRole('button',{name,exact:true}).click();await ready();await page.locator('.cf-stage').screenshot({path:'/tmp/redraw-mobile-race-'+i+'.png'})}
 const pre=await page.evaluate(()=>({look:H().look,medal:H().medal,gcos:JSON.stringify(G.cos||[])}));
 await page.getByRole('button',{name:/返回原本的商店/}).click();await page.getByRole('heading',{name:'冰雪禮裝',exact:true}).waitFor();
 const after=await page.evaluate(()=>({look:H().look,medal:H().medal,gcos:JSON.stringify(G.cos||[])}));assert.deepEqual(pre,after,'fitting room does not mutate game save');
 // Simulated local purchase to check the actual store/equip and game display with existing saved IDs.
 await page.evaluate(()=>{H().medal=380;render()});await page.getByRole('button',{name:/換這一套/}).click();assert(await page.evaluate(()=>cosN()===20&&(G.cos||[]).includes(20)&&H().medal===0));
 await page.evaluate(()=>{V='now';SUB='';PLAY=null;render()});await page.waitForTimeout(1500);await page.screenshot({path:'/tmp/redraw-mobile-game.png'});
 assert.equal(errors.length,0,JSON.stringify(errors));assert.equal(failed.length,0,JSON.stringify(failed));
 console.log('PASS local 390px phone: ice outfit medal store, immediate and native fitting room, male/female, walk/attack/down, horned/winged race, no save mutation, actual local purchase and game display');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1;server.close()});
