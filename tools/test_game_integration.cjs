const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto'),path=require('node:path');
const d=path.resolve(__dirname,'..'),html=fs.readFileSync(d+'/index.html','utf8');
const script=html.match(/<script>\s*\/\* ================= 資料[\s\S]*?<\/script>/)[0].slice(8,-9);
const code=script.slice(0,script.indexOf('G=load();if(G){'));
const nodes=new Map(),kv=new Map();
const make=()=>({innerHTML:'',innerText:'',value:'',style:{setProperty(){}},dataset:{},classList:{add(){},remove(){},toggle(){}},addEventListener(){},removeEventListener(){},querySelector(){return null},querySelectorAll(){return []},setAttribute(){},focus(){},appendChild(){},getBoundingClientRect(){return {width:390,height:600}}});
const ctx={console,Date,Math,TextEncoder,TextDecoder,URL,crypto:crypto.webcrypto,performance:{now:()=>0},localStorage:{getItem:k=>kv.get(k)||null,setItem:(k,v)=>kv.set(k,v),removeItem:k=>kv.delete(k)},document:{body:make(),documentElement:make(),hidden:false,getElementById:k=>{if(!nodes.has(k))nodes.set(k,make());return nodes.get(k)},querySelector(){return null},querySelectorAll(){return []},createElement:make,addEventListener(){},removeEventListener(){}},location:{protocol:'http:',href:'http://local/',search:'',hash:'',reload(){}},navigator:{language:'zh-TW',userAgent:'test',clipboard:{}},Image:class{decode(){return Promise.resolve()} addEventListener(){}},setTimeout(){return 0},clearTimeout(){},setInterval(){return 0},clearInterval(){},addEventListener(){},removeEventListener(){},requestAnimationFrame(){return 0},cancelAnimationFrame(){},scrollTo(){},scrollY:0,innerWidth:390,innerHeight:844,matchMedia:()=>({matches:false,addEventListener(){}}),btoa:s=>Buffer.from(s,'binary').toString('base64'),atob:s=>Buffer.from(s,'base64').toString('binary')};
ctx.window=ctx;ctx.self=ctx;vm.createContext(ctx);
vm.runInContext(fs.readFileSync(d+'/journey.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(d+'/polish.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(d+'/living.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(d+'/costume-fit.js','utf8'),ctx);
vm.runInContext(code,ctx,{timeout:15000});
const run=s=>vm.runInContext(s,ctx,{timeout:10000});
assert(run("vNew().includes('race-bust-v1')"));
run("NW.shop=1;begin('bell','測試角色',0,0);PLAYV.journey=kjPanel;");
assert(run("G.h.n==='測試角色'"));
assert(run("G.eat!=null"));
run("kjOpen()");
assert(nodes.get('app').innerHTML.includes('潮聲的來信'));
run("KJ.choose(G,0);goalAdd('kill',3);KJ.finish(G);save();");
assert(run("G.kj.salt===3 && G.kj.done.length===1"));
run("kjRecipe(eS(),KJ.recipes[0]);kjRecipe(eS(),KJ.recipes[1]);kjRecipe(eS(),KJ.recipes[1]);");
assert(run("eS().menu.filter(KJ.isJourneyFish).length===2"));
assert(run("ePlan(eS()).every(x=>x[0]!=='藍沼晶鹽')"));
assert(run("KJ.transfer(G,eS(),eCap(eS())-eHave(eS()))===3"));
assert(run("eS().ing['藍沼晶鹽']===3"));
run("const special=eS().menu.find(d=>d.L.includes('藍沼晶鹽'));eS().ing['白魚']=5;eS().ing['香草']=5;KJ.choose(G,0);eUse(eS(),special);kjSale(special);eUse(eS(),special);kjSale(special);");
assert(run("eS().ing['藍沼晶鹽']===1"));
assert(run("KJ.finish(G)!==null"));
run("save();G=load();");
assert(run("G.kj.done.length===2&&G.eat.ing['藍沼晶鹽']===1"));
run("PLAY={k:'journey'};render()");
assert(nodes.get('app').innerHTML.includes('街角亮起一盞燈'));
assert(run("eVBuy(eS()).includes('藍沼晶鹽')===false")); // never offer limited resource at market
console.log('PASS: actual game declarations, startup/new-player HTML, restaurant ownership, resource plan, recipe rendering, ingredient consumption, journey progress and actual save/load.');

// Actual game simulation: run complete operating shift, including named story reservation,
// manual service queue, in-game walk/cook/eat timers, dish payment, settlement and persisted report.
run(`const Etest=eS();Etest.menu.forEach(d=>d.on=KJ.isJourneyFish(d)?1:0);Etest.ing={'白魚':20,'香草':20,'鹽':20,'藍沼晶鹽':3};Etest.goods={};Etest.au=0;
  Etest.menu.forEach(d=>{if(d.on)d.p=dV(d)});Etest.rq=3;KJ.choose(G,0);
  const reservation=rvL(Etest)[3];if(!reservation.kj||!rvChk(Etest,reservation).ok)throw Error('reservation unavailable');
  const before=Etest.box;srPaint=()=>{};srStart();
  let started=!!SR,steps=0;while(SR&&steps++<24000){
   const a=SR.A[0];for(const c of SR.C)if(ACTV(c)&&a.tg!==c.id&&!a.q.includes(c.id))a.q.push(c.id);
   srStep(.12)
  }
  if(!started||SR)throw Error('shift did not end');
  globalThis.simulation={before,after:Etest.box,report:Etest.kjReports?.[0],route:G.kj.active.p,reservation:rvS(Etest)[3]};
`);
console.log('Shift simulation:',ctx.simulation);
assert(ctx.simulation.report.customers>=3);
assert(ctx.simulation.report.gross>0);
assert.equal(ctx.simulation.after-ctx.simulation.before,ctx.simulation.report.gross-ctx.simulation.report.wage-ctx.simulation.report.buy);
assert.equal(ctx.simulation.reservation,1);
assert(ctx.simulation.report.paid.some(d=>d.n==='白帆烤魚'||d.n==='晶鹽白帆魚'));
assert.equal(ctx.simulation.route,1);
assert(run("kjShiftReport(eS()).includes(eS().kjReports[0].stars.toFixed(1)+'</strong>')"));
run('save();G=load()');assert(run('eS().kjReports.length===1&&G.kj.active.p===1'));
console.log('PASS: live shift engine, story reservation, payment ledger, settlement, persisted feedback and actual journey progress.');

// Actual event hooks feed life journal, and one-time materials survive a save/reload.
run("goalAdd('walk',3);goalAdd('talk',2);const prevSeal=KJ.state(G).seals;kmClaim(2);save();G=load()");
assert(run("KM.state(G).tiers[2]===1 && KJ.state(G).seals===prevSeal+1"));
run("kmClaim(2);");assert(run("KJ.state(G).seals===prevSeal+1"));
assert(run("KM.state(G).count.cook>0 && KM.state(G).count.shift>=1"));
assert(run("kmPanel().includes('王國生活誌') && kmPanel().includes('旅行記錄者')"));
assert(run("lkP(plPeace(lkMk(24,{w:6,t:2,s:1})).l).w===0 && lkP(plPeace(lkMk(24,{w:6,t:2,s:1})).l).t===2"));
assert(run("['till','stove','seat','cloth','sofa','shelf','glass','ice','rug','plant','lamp','book','range','fire'].every(k=>furSvg(k).includes('<rect'))"));
console.log('PASS: event hooks, life journal reward and save, peace-mode look, furniture render.');

// Living-world end-to-end integration on actual game engine; retain old save fields and existing main story.
run(`G.at='crown';G.stall.t='crown';LW_TAB='crown';lwOpen('crown');`);
assert(nodes.get('app').innerHTML.includes('空掉的麵包籃'));
assert(run("Object.entries(LWorld.towns).every(([k,d])=>TOWN[k]&&FOLK[k].some(f=>f.n===d.npc)&&lwNear(k).length>0&&d.recipe[2].every(x=>ING[x])&&ING[d.rare].limited&&dJ({m:d.recipe[1],L:d.recipe[2]}).st>=3&&[d.fl,d.alt].includes(dJ({m:d.recipe[1],L:d.recipe[2]}).top[0]))"));
run(`LWorld.choose(G,'crown',0);reward(['slime'],{map:'orchard'});reward(['slime'],{map:'orchard',idle:true});`);
assert(run("LWorld.town(G,'crown').a.p===1")); // actual kill, not offline
run("reward(['slime','slime'],{map:'orchard'});lwFinish('crown')");
assert(run("LWorld.town(G,'crown').done[0]===0&&LWorld.town(G,'crown').stock===3"));
run("LWorld.choose(G,'crown',0);talk('crown',0);talk('crown',0);");
assert(run("LWorld.town(G,'crown').a.p===1"));
run("talk('crown',2);lwFinish('crown');");
assert(run("LWorld.town(G,'crown').done.length===2"));
run("talk('crown',1)");
assert(nodes.get('app').innerHTML.includes('地方故事・銀冠城'));
run("lwOpen('crown');lwRecipe(eS(),'crown');LWorld.transfer(G,'crown',eS(),eCap(eS())-eHave(eS()));");
assert(run("eS().menu.some(d=>d.n==='金麥香菇焗餅') && !ePlan(eS()).some(x=>x[0]==='王都金麥粉')"));
assert(run("eVBuy(eS()).includes('王都金麥粉')===false"));
run("LWorld.choose(G,'crown',1);const Y=eS();Y.menu.forEach(d=>d.on=d.n==='金麥香菇焗餅'?1:0);Y.ing={'麵粉':20,'蘑菇':20,'起司':20,'王都金麥粉':10};Y.goods={};Y.cr=['tim'];Y.lwTheme='local';Y.au=0;delete Y.rq;srStart();let lwSteps=0;while(SR&&lwSteps++<24000){const a=SR.A[0];for(const c of SR.C)if(ACTV(c)&&a.tg!==c.id&&!a.q.includes(c.id))a.q.push(c.id);srStep(.12)}");
assert(run("!SR&&eS().lwReports[0].n>=3&&eS().lwReports[0].cost>0&&eS().lwReports[0].gain===eS().lwReports[0].gross-eS().lwReports[0].cost-eS().lwReports[0].wage"));
assert(run("LWorld.town(G,'crown').a.p===1&&LWorld.state(G).training.tim===1"));
run("lwFinish('crown');save();G=load()");
assert(run("LWorld.town(G,'crown').done.length===3&&eS().lwTheme==='local'&&eS().lwReports[0].dishes[0].name==='金麥香菇焗餅'&&LWorld.state(G).training.tim===1"));
assert(run("lwManager(eS()).includes('經營分析')&&lwManager(eS()).includes('經營策略')&&lwBranch(eS()).includes('各店策略')&&eVCrew(eS()).includes('實務訓練')"));
run("lwOpen('crown')");
assert(nodes.get('app').innerHTML.includes('後續地方委託'));
run("LWorld.commission(G,'crown',0);G.at='orchard';lwField('ev','orchard');lwField('ev','orchard');lwField('ev','orchard');lwField('ev','orchard');");
assert(run("LWorld.town(G,'crown').co.p===4"));
console.log('PASS: real combat, talk deduplication, linked recipe/ingredient, manual operating shift, financial accounting, employee training, story persistence, and ongoing commissions.');
console.log('Regional dishes:',run("Object.entries(LWorld.towns).map(([k,d])=>[k,d.recipe[0],dJ({m:d.recipe[1],L:d.recipe[2]}).top[0],dJ({m:d.recipe[1],L:d.recipe[2]}).st])"));
// Check actual offline engine: a different place's cook cannot advance the current-town story.
run(`G.at='crown';G.stall.t='sail';LWorld.choose(G,'sail',1);const off=eS();off.menu=[{id:'offfish',n:'海味鮮湯',m:'煮',L:['白魚','貝肉','魚露','鹽'],p:1,on:1,x:0}];off.menu[0].p=dV(off.menu[0]);off.ing={'白魚':15,'貝肉':15,'魚露':15,'鹽':15};off.goods={};off.cr=['tim'];off.open=1;off.au=0;off.last=Date.now()-6*36e5;eatTick1();`);
assert(run("LWorld.town(G,'sail').a.p===3&&G.at==='crown'"));
console.log('PASS: actual offline shop sales advance the correct town while player is elsewhere.');

// Fitting room does not alter character data.
run("G.at='crown';const fittedSave=JSON.stringify(G);V='now';SUB='wear';PLAY=null;cosFitOpen(120)");
assert(nodes.get('app').innerHTML.includes('王國試衣間')&&nodes.get('app').innerHTML.includes('原初聖者'));
run("CFIT.race=6;CFIT.sex=1;CFIT.variant=2;CFIT.pose='atk';CFIT.dye=4;CFIT.weapon=true;render();cosFitBack()");
assert(run("CFIT===null&&V==='now'&&SUB==='wear'&&JSON.stringify(G)===fittedSave"));
console.log('PASS: fitting room no save changes, return to original view.');
