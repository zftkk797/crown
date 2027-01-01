/* 王國旅程 v1：短篇選擇、跨玩法委託與限量食材。無每日簽到、沒有倒數失敗。 */
const KJ = (() => {
  const chapters = [
    {title:'潮聲的來信',intro:'商人送來一封被海水浸濕的信。有人把魚送回港口，卻不願提自己在哪裡找到牠。漁婦請你查一查，不必現在出遠門。',routes:[
      {name:'沿著腳印找線索',key:'kill',need:3,action:'打倒 3 隻野外魔物（掛機不算）',result:'你在營地找到裝晶鹽的破袋，沿著記號還給漁婦。她把私藏的魚排食譜交給你。',salt:3,seals:1,next:'map'},
      {name:'向城裡的人打聽',key:'talk',need:2,action:'和城裡的人說話 2 次',result:'你把幾段說法拼在一起，原來是漁夫把魚分給了避風的旅人。漁婦鬆了口氣，拿出家傳魚排食譜。',salt:1,seals:2,next:'town'}
    ]},
    {title:'餐桌上的海味',intro:'港口的漁婦想知道，大家是否還記得以前那道菜。你可以當廚師，也可以替她找新鮮漁獲。',routes:[
      {name:'把白帆烤魚端上桌',key:'fishSale',need:2,action:'在任一家自己的店賣出 2 份白帆烤魚或晶鹽白帆魚（手動或離線營業皆可）',result:'第一位客人吃到一半想起祖父。第二位客人請你在菜單上留下原來的名字。你答應保留這份食譜。',salt:2,seals:2,next:'eat'},
      {name:'幫漁婦準備明天的漁獲',key:'fish',need:3,action:'釣到 3 條魚，不必開店',result:'漁婦在碼頭上把幾條魚分送給鄰居。她請你帶著一串貝殼，讓大家知道這些魚從哪裡來。',salt:1,seals:2,next:'town'}
    ]},
    {title:'街角亮起一盞燈',intro:'傳聞開始在街上流傳。老木匠想為旅人留一張桌子、一盞燈；也想看看這座王國還有哪些地方值得停留。',routes:[
      {name:'開一班讓旅人休息',key:'shift',need:1,action:'自己開門營業，完成至少 3 位客人、平均 3 星以上的一班',result:'打烊時，最後一桌客人走了又回頭。他們說下次還想坐在這個位置。老木匠願意送你一盞燈。',salt:2,seals:2,next:'eat'},
      {name:'替旅人寫一張路線圖',key:'walk',need:3,action:'前往其他地方 3 次',result:'你把路線、可以歇腳的小店和沿途看到的燈火記下。木匠把地圖釘在牆上，旅人有了新的停靠處。',salt:1,seals:2,next:'map'}
    ]},
    {title:'王國的回信',intro:'走過這幾段路後，有人寄信給你：下次想來就來，不必趕時間。試著再選一種你喜歡的玩法，為這趟旅程收尾。',routes:[
      {name:'再去看看地下水庫',key:'raid',need:1,action:'成功通關任一副本，低等級可先選另一條',result:'新的故事從副本帶回城裡。你把信上的印記留在手札，每次回來都能補上一段新的旅程。',salt:3,seals:3,next:'town'},
      {name:'在城裡舉辦一場小聚會',key:'game',need:2,action:'完成 2 次小遊戲',result:'客人沒有問你打過多少魔物，而是問下次還能不能一起玩。這張回信就夾在手札裡。',salt:2,seals:3,next:'town'}
    ]}
  ];
  const weekly=[
    {name:'旅人的晚餐',key:'fishSale',need:3,action:'賣出 3 份旅程魚料理',salt:2,seals:1,next:'eat'},
    {name:'陌生地方的地圖',key:'walk',need:4,action:'前往別的地方 4 次',salt:1,seals:1,next:'map'},
    {name:'漁夫的委託',key:'fish',need:4,action:'釣到 4 條魚',salt:2,seals:1,next:'town'},
    {name:'沿路蒐集新線索',key:'ev',need:3,action:'在野外探索 3 次',salt:2,seals:1,next:'map'},
    {name:'晚餐與燈火',key:'shift',need:1,action:'自己完成一班 3 位客人、平均 3 星以上的營業',salt:2,seals:1,next:'eat'},
    {name:'相聚的理由',key:'game',need:2,action:'完成 2 次小遊戲',salt:1,seals:1,next:'town'}
  ];
  const recipes=[
    {name:'白帆烤魚',L:['白魚','鹽','香草']},
    {name:'晶鹽白帆魚',L:['白魚','藍沼晶鹽','香草']}
  ];
  const cap=(n,max=9999)=>Number.isFinite(+n)?Math.max(0,Math.min(max,Math.floor(+n))):0;
  const weekId=(now=Date.now())=>Math.floor((now/864e5+3)/7);
  function fresh(){return {v:1,done:[],salt:0,seals:0,active:null,commission:null,lastOffer:-1,weeklyDone:0}}
  function state(g){
    if(!g) return null;
    let s=g.kj;
    if(!s||typeof s!=='object'||Array.isArray(s)||s.v!==1)s=g.kj=fresh();
    if(!Array.isArray(s.done))s.done=[];
    const bad=s.done.findIndex((x,i)=>!chapters[i]||!Number.isInteger(x)||!chapters[i].routes[x]);
    if(bad!==-1)s.done=s.done.slice(0,bad);
    if(s.done.length>chapters.length)s.done=s.done.slice(0,chapters.length);
    s.salt=cap(s.salt,100);s.seals=cap(s.seals,1000);s.weeklyDone=cap(s.weeklyDone,9999);
    s.lastOffer=Number.isInteger(s.lastOffer)?s.lastOffer:-1;
    if(s.active){const r=chapters[s.done.length]?.routes[s.active.r];if(!r||s.active.c!==s.done.length)s.active=null;else s.active.p=cap(s.active.p,r.need)}
    if(s.commission){const c=s.commission,r=weekly[c.r];if(!r||!Number.isInteger(c.w)||c.w>s.lastOffer||s.done.length!==chapters.length)s.commission=null;else c.p=cap(c.p,r.need)}
    return s;
  }
  function choose(g,i){const s=state(g),c=chapters[s.done.length];if(!c||!c.routes[i]||s.active)return false;s.active={c:s.done.length,r:i,p:0};return true}
  function abandon(g){const s=state(g);if(!s.active)return false;s.active=null;return true}
  function record(g,k,n=1){
    if(!g?.kj||!Number.isFinite(n)||n<=0)return;
    const s=state(g);
    if(s.active){const a=s.active,r=chapters[a.c].routes[a.r];if(r.key===k)a.p=cap(a.p+n,r.need)}
    if(s.commission){const a=s.commission,r=weekly[a.r];if(r.key===k)a.p=cap(a.p+n,r.need)}
  }
  function grant(s,r){s.salt=cap(s.salt+r.salt,100);s.seals=cap(s.seals+r.seals,1000)}
  function finish(g){const s=state(g),a=s.active;if(!a)return null;const r=chapters[a.c].routes[a.r];if(a.p<r.need)return null;s.done.push(a.r);s.active=null;grant(s,r);return r}
  function offers(w){return [0,1,2].map(i=>((w%weekly.length+weekly.length)%weekly.length+i*2)%weekly.length)}
  function accept(g,r,w=weekId()){const s=state(g);if(s.done.length!==chapters.length||s.commission||w<=s.lastOffer||!offers(w).includes(r))return false;s.lastOffer=w;s.commission={r,w,p:0};return true}
  function changeCommission(g,r){const s=state(g),a=s.commission;if(!a||!offers(a.w).includes(r)||r===a.r)return false;s.commission={r,w:a.w,p:0};return true}
  function completeCommission(g){const s=state(g),c=s.commission;if(!c)return null;const r=weekly[c.r];if(c.p<r.need)return null;s.commission=null;grant(s,r);s.weeklyDone=cap(s.weeklyDone+1);return r}
  function drop(g,n){if(!g?.h||!Number.isInteger(n)||n<1)return 0;const s=state(g),actual=Math.min(n,100-s.salt);s.salt+=actual;return actual}
  function isJourneyFish(d){return !!d&&d.m==='烤'&&recipes.some(r=>d.L?.length===r.L.length&&r.L.every(k=>d.L.includes(k)))}
  function hasRecipe(E,r){return E.menu.some(d=>d.m==='烤'&&d.L?.length===r.L.length&&r.L.every(k=>d.L.includes(k)))}
  function transfer(g,E,space,count=5){const s=state(g),n=Math.min(s.salt,cap(space),cap(count));if(!E||n<=0)return 0;s.salt-=n;E.ing=E.ing||{};E.ing['藍沼晶鹽']=cap(E.ing['藍沼晶鹽'])+n;return n}
  function redeem(g,E,k,cost){const s=state(g);if(!E||!['plant','lamp','rug'].includes(k)||cost!==({plant:1,lamp:2,rug:1})[k]||s.seals<cost)return false;s.seals-=cost;E.own=E.own||{};E.own[k]=cap(E.own[k])+1;return true}
  return {chapters,weekly,recipes,state,choose,abandon,record,finish,offers,accept,changeCommission,completeCommission,drop,isJourneyFish,hasRecipe,transfer,redeem,weekId};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=KJ;
/* 這些 adapter 在主遊戲初始化後被呼叫；既有存檔格式未改。 */
function kjRecord(key,n=1){if(typeof G!=='undefined'&&G){KJ.record(G,key,n);if(typeof KM!=='undefined')KM.record(G,key,n)}}
function kjSale(d){if(KJ.isJourneyFish(d))kjRecord('fishSale')}
function kjPaid(d){kjSale(d);if(d&&SR){const m=SR.kjPaid=SR.kjPaid||{};const k=d.id||d.n;const a=m[k]||(m[k]={n:d.n,count:0});a.count++}}
function kjReservations(E){
  if(!G.kj||!KJ.state(G).done.length)return [];
  return [{nm:'白帆漁婦與家人',n:2,t:'兩位，想吃白帆烤魚或晶鹽白帆魚，想坐在一起',ok:KJ.isJourneyFish,cz:-9,kj:true}]
}
function kjReservationStock(E,g,D){
  if(!g.kj)return sum(D.map(d=>eServ(E,d)))>=g.n;
  // Only two guests: check both dish combinations against shared stock.
  return D.some(a=>D.some(b=>{const used={};for(const k of [...a.L,...b.L])used[k]=(used[k]||0)+1;return Object.keys(used).every(k=>(E.ing[k]||0)>=used[k])}))
}
function kjShiftLog(S,E,wage){
  if(S.sg)return;
  const paid=Object.values(S.kjPaid||{}).sort((a,b)=>b.count-a.count).slice(0,12);
  const r={at:Date.now(),customers:S.n,lost:S.lost,stars:S.n?Math.round(S.sum/S.n*10)/10:0,gross:S.z+S.tip,wage,buy:S.buy||0,wait:Math.round(S.K.mw),paid};
  E.kjReports=[r,...(Array.isArray(E.kjReports)?E.kjReports:[])].slice(0,5)
}
function kjShiftReport(E){
  const L=Array.isArray(E.kjReports)?E.kjReports.filter(x=>x&&typeof x==='object'&&Number.isFinite(x.customers)&&Number.isFinite(x.gross)).slice(0,5):[];if(!L.length)return '';
  const r=L[0],p=L[1],fmtN=n=>fmt(Number.isFinite(n)?n:0);
  const diff=p?r.customers-p.customers:0,stars=n=>Number.isFinite(n)?n.toFixed(1):'0.0';
  const advice=!r.customers?'這一班沒有成交：先檢查菜單、備貨、桌位是否可達。':r.wait>20?'最長等待時間偏長。先試著把爐台移近桌區，或加一位外場；再對比下一班。':r.lost>r.customers*.35?'離席比例較高。先檢查座位數與價錢，不要急著增加廣告。':'這一班服務較順。下一班只改一個變因，例如售價或新菜，再比較結果。';
  return '<details class="gc"><summary><b>營業回顧｜最近 '+L.length+' 班</b></summary><p>'+advice+'</p><div class="kj-stats"><div><strong>'+fmtN(r.customers)+'</strong><small>成交人數'+(p?'（'+(diff>=0?'+':'')+diff+'）':'')+'</small></div><div><strong>'+fmtN(r.lost)+'</strong><small>未成交</small></div><div><strong>'+stars(r.stars)+'</strong><small>平均星等</small></div></div><p>收款（含小費） '+fmtN(r.gross)+'・薪水 −'+fmtN(r.wage)+'・班中補貨 −'+fmtN(r.buy)+'<br><b>班中現金變動 '+fmtN(r.gross-r.wage-r.buy)+'</b><small>（不含班前備貨與原有庫存成本，不是全成本利潤）</small></p><p class="sm">最長待服務時間 '+fmtN(r.wait)+' 秒。</p>'+(Array.isArray(r.paid)&&r.paid.length?'<p>已付款菜色：'+r.paid.filter(d=>d&&typeof d.n==='string').map(d=>esc(d.n)+' ×'+fmtN(d.count)).join('、')+'</p>':'')+(p?'<p class="sm">前一班：成交 '+fmtN(p.customers)+'・未成交 '+fmtN(p.lost)+'・平均 '+stars(p.stars)+' 星。</p>':'')+'</details>'
}
function kjRaidLoot(id,df){if(id!=='res')return;const n=KJ.drop(G,2+df);if(n)say('水庫的寶箱還有藍沼晶鹽 ×'+n+'，已收進王國手札。','loot')}
function kjOpen(){if(!G||!G.h||F||G.dg||G.idle||SR||PT.role==='guest')return;V='now';SUB='';PLAY={k:'journey'};MSG=[];KJ.state(G);save();render();scrollTo(0,0)}
function kjButton(){const s=G.kj?KJ.state(G):null;return btn('王國手札',kjOpen,{c:'gold',s:s?(s.done.length===KJ.chapters.length?'旅程已完成・每週委託':KJ.chapters[s.done.length].title):'從一封來信開始・不必解主線',dis:!!G.dg||!!G.idle||!!SR||PT.role==='guest'})}
function kjGo(where){if(where==='eat')return ()=>{if(!TOWN[G.at]){V='map';PLAY=null;SUB='';render();return}go('now','eat')()};if(where==='map')return go('map');return go('now')}
function kjRecipe(E,r){const s=KJ.state(G);if(!s.done.length||!E||E.menu.length>=12||KJ.hasRecipe(E,r))return;const d={id:wTx().slice(0,8),n:r.name,m:'烤',L:r.L.slice(),p:0,on:E.menu.filter(x=>x.on).length<8?1:0,x:0};d.p=dV(d);E.menu.push(d);say('已把'+r.name+'寫入菜單；備好食材就能賣。','loot')}
function kjPanel(){
  const s=KJ.state(G),E=eS(),c=KJ.chapters[s.done.length],a=s.active;
  const act=(f)=>R(f), label=r=>r.action+'・晶鹽 '+r.salt+'、旅印 '+r.seals;
  const here=(r)=>btn(r.next==='eat'?'前往自己的店':r.next==='map'?'打開王國地圖':'回到現在的地方',kjGo(r.next),{c:'ghost'});
  const outcome=()=>s.done.length?'<h2>已寫進手札</h2>'+s.done.map((r,i)=>'<div class="gc"><b>'+KJ.chapters[i].title+'：'+KJ.chapters[i].routes[r].name+'</b><p>'+KJ.chapters[i].routes[r].result+'</p></div>').join(''):'';
  let story='';
  if(c){
    const bridge=[
      [],
      ['你把晶鹽袋上的印記畫在手札。漁婦看見它，認出海上的舊航線。','漁夫記得你沒有逼他說出秘密，只想替旅人留一口熱食。'],
      ['吃到魚的客人留了紙條，問這座店下次什麼時候開門。','碼頭上有人把你的魚分給剛到岸的旅人，他們在找一處能坐下的地方。'],
      ['木匠把一盞燈掛在你經常走過的門口。那裡開始有人等朋友一起吃飯。','有旅商照你的地圖走了一趟，回來時在空白處補上了一個新的歇腳點。']
    ];
    const extra=s.done.length?bridge[s.done.length]?.[s.done[s.done.length-1]]:'';
    story='<h2>第 '+(s.done.length+1)+' 段：'+c.title+'</h2>'+(extra?'<p class="note">'+extra+'</p>':'')+'<p class="lead">'+c.intro+'</p>';
    if(!a)story+='<div class="acts">'+c.routes.map((r,i)=>btn(r.name,act(()=>KJ.choose(G,i)),{c:'pri',s:label(r)})).join('')+'</div><p class="sm">兩條路只需選一條。完成前可以改選，沒有期限。</p>';
    else{const r=c.routes[a.r];story+='<div class="gc"><b>'+r.name+'</b><p>'+r.action+'</p><p>進度 '+a.p+' / '+r.need+'</p>'+bar(a.p,r.need,'mp')+'<div class="acts">'+(a.p===r.need?btn('寫下結果',act(()=>{const q=KJ.finish(G);if(q)say(q.result+' 獲得晶鹽 '+q.salt+'、旅印 '+q.seals+'。','loot')}),{c:'gold'}):here(r))+btn('改走另一條路（重設本段進度）',act(()=>KJ.abandon(G)),{c:'ghost'})+'</div></div>'}
  }else{
    story='<h2>回信已收到</h2><p>四段旅程都已走過。你會一直保留自己的選擇，以及這些地方留下的印記。接下來，可以只做你喜歡的每週委託。未完成的委託不會過期。</p>';
    const w=KJ.weekId();
    if(s.commission){const a=s.commission,r=KJ.weekly[a.r];story+='<div class="gc"><b>'+r.name+'</b><p>'+r.action+'</p><p>進度 '+a.p+' / '+r.need+'</p>'+bar(a.p,r.need,'mp')+'<div class="acts">'+(a.p===r.need?btn('交付委託',act(()=>{if(KJ.completeCommission(G))say('委託完成。你的旅印和晶鹽已收下。','loot')}),{c:'gold'}):here(r))+KJ.offers(a.w).filter(i=>i!==a.r).map(i=>btn('改選 '+KJ.weekly[i].name+'（重設本週進度）',act(()=>KJ.changeCommission(G,i)),{c:'ghost'})).join('')+'</div></div>'}
    else if(w>s.lastOffer)story+='<div class="acts">'+KJ.offers(w).map(i=>btn(KJ.weekly[i].name,act(()=>KJ.accept(G,i,w)),{s:label(KJ.weekly[i])})).join('')+'</div><p class="sm">選一件就好。這週不做也不損失進度。</p>';
    else story+='<p class="note">這週已交付。下一週會換新的委託，你可以先自由活動。</p>';
  }
  const recipeUI=s.done.length?'<h2>港口的食譜</h2><p>普通版可用市場食鹽常態經營；晶鹽限量版的特殊材料不能用一般補貨買到。水庫正常領寶箱可再獲得晶鹽。</p>'+(E?'<div class="acts">'+KJ.recipes.map(r=>btn(KJ.hasRecipe(E,r)?r.name+'・已在菜單':'登錄 '+r.name,act(()=>kjRecipe(E,r)),{s:r.L.join('、'),dis:KJ.hasRecipe(E,r)||E.menu.length>=12})).join('')+btn('把晶鹽搬到這間店（最多 5 份）',act(()=>{const n=KJ.transfer(G,E,eCap(E)-eHave(E));if(n)say('搬了 '+n+' 份晶鹽。','loot')}),{s:'手札 '+s.salt+' 份・店內 '+(E.ing['藍沼晶鹽']||0)+' 份',dis:!s.salt||eHave(E)>=eCap(E)})+btn('去店裡備貨或營業',kjGo('eat'),{c:'pri'})+'</div>':'<div class="acts">'+btn('想試開一家店',kjGo('eat'),{s:'不開店也能完成所有旅程'})+'</div>'):'';
  const shop=E?'<h2>用旅印替店裡添東西</h2><div class="acts">'+[['plant',1,'盆栽'],['lamp',2,'立燈'],['rug',1,'地毯']].map(([k,c,n])=>btn('換 '+n,act(()=>{if(KJ.redeem(G,E,k,c))say(n+'已放入這間店的家具倉庫。','loot')}),{s:c+' 旅印・可直接去布置',dis:s.seals<c})).join('')+'</div>':'<p class="sm">旅印可以留著，未來有自己的店就能換家具。</p>';
  return '<section class="top"><h1>王國手札</h1><p class="lead">這不是每日任務。選擇想做的事，看看它會在王國留下什麼。</p><div class="kj-stats"><div><strong>'+s.done.length+' / '+KJ.chapters.length+'</strong><small>旅程</small></div><div><strong>'+s.salt+'</strong><small>藍沼晶鹽</small></div><div><strong>'+s.seals+'</strong><small>旅印</small></div></div>'+msgs()+story+recipeUI+shop+outcome()+'<div class="acts">'+btn('返回',go('now'),{c:'ghost'})+'</div></section>';
}
