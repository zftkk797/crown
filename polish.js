/* 王國生活誌：永久生涯，不要求簽到或連續登入。 */
const KM=(()=>{
 const paths=[
  {name:'冒險家',icon:'⚔',desc:'探索與戰鬥。',next:'map',steps:[{title:'踏上旅途',req:{kill:6,ev:2},salt:1,seals:1},{title:'野外傳聞',req:{kill:16,boss:1,walk:3},salt:2,seals:2},{title:'地下奧秘',req:{kill:30,raid:1,ev:5},salt:4,seals:3}]},
  {name:'街坊店主',icon:'♜',desc:'讓客人想再回來。',next:'eat',steps:[{title:'第一桌客人',req:{cook:5,shift:1},salt:1,seals:1},{title:'口耳相傳',req:{cook:18,shift:2},salt:2,seals:2},{title:'王國名店',req:{cook:40,shift:4},salt:3,seals:4}]},
  {name:'旅行記錄者',icon:'✦',desc:'不打怪也能到處旅行。',next:'map',steps:[{title:'新的街道',req:{walk:3,talk:2},salt:1,seals:1},{title:'河流與山丘',req:{walk:8,fish:5,ev:3},salt:2,seals:2},{title:'旅行家之書',req:{walk:16,fish:12,talk:8},salt:3,seals:3}]},
  {name:'城中友人',icon:'♧',desc:'遊戲、聊天與認識新朋友。',next:'fun',steps:[{title:'消磨午後',req:{game:2,talk:2},salt:1,seals:1},{title:'熟悉的面孔',req:{game:5,talk:5},salt:2,seals:2},{title:'好友滿天下',req:{game:10,talk:10,walk:6},salt:3,seals:3}]}
 ];
 const cap=(n,max=9999)=>Number.isFinite(n)?Math.max(0,Math.min(max,Math.floor(n))):0;
 const keys=[...new Set(paths.flatMap(p=>p.steps.flatMap(t=>Object.keys(t.req))))];
 function state(g){let s=g.km;if(!s||s.v!==1||!s.count||typeof s.count!=='object'||!Array.isArray(s.tiers))s=g.km={v:1,count:{},tiers:[0,0,0,0]};s.tiers=paths.map((p,i)=>cap(s.tiers[i],p.steps.length));for(const k of keys)s.count[k]=cap(s.count[k]);return s}
 function record(g,k,n=1){if(!g?.h||!keys.includes(k)||!Number.isFinite(n)||n<=0)return;const s=state(g);s.count[k]=cap(s.count[k]+n)}
 function current(g,i){const s=state(g),p=paths[i];if(!p)return null;const t=p.steps[s.tiers[i]];if(!t)return null;return {...t,ready:Object.entries(t.req).every(([k,n])=>s.count[k]>=n),progress:Object.entries(t.req).map(([k,n])=>({key:k,n,p:Math.min(n,s.count[k])}))}}
 function claim(g,i){const t=current(g,i);if(!t?.ready)return null;state(g).tiers[i]++;return t}
 return {paths,keys,state,record,current,claim};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=KM;
const KMNames={kill:'打倒魔物',ev:'野外探索',boss:'打倒頭目',walk:'前往其他地方',raid:'副本頭目',cook:'成交客人',shift:'合格營業班次',talk:'城中交談',fish:'釣魚',game:'完成小遊戲'};
function kmOpen(){if(F||G.dg||G.idle||SR||PT.role==='guest')return;V='now';SUB='';PLAY={k:'mastery'};MSG=[];KM.state(G);save();render();scrollTo(0,0)}
function kmGo(k){if(k==='eat')return kjGo('eat');if(k==='fun')return go('fun');return go('map')}
function kmClaim(i){const t=KM.claim(G,i);if(!t)return;const s=KJ.state(G);s.seals=Math.min(1000,s.seals+t.seals);const salt=KJ.drop(G,t.salt);say('獲得「'+t.title+'」紀念章、旅印 '+t.seals+'、藍沼晶鹽 '+salt+'。','loot')}
function kmPanel(){const s=KM.state(G);return '<section class="top"><div class="pl-hero"><span>自由生涯・永久紀念章</span><h1>王國生活誌</h1><p>四條路都會自然累積。不必選主線、沒有期限。</p><b>'+s.tiers.reduce((a,b)=>a+b,0)+' / 12 枚紀念章</b></div>'+msgs()+KM.paths.map((p,i)=>{const t=KM.current(G,i);return '<article class="pl-path"><div class="pl-pathhead"><span aria-hidden="true">'+p.icon+'</span><div><h2>'+p.name+' <small>'+s.tiers[i]+' / 3</small></h2><p>'+p.desc+'</p></div></div>'+(!t?'<p class="pl-complete">三枚紀念章已全數獲得</p>':'<h3>'+t.title+'</h3>'+t.progress.map(a=>'<div class="pl-goal"><span>'+KMNames[a.key]+'</span><b>'+a.p+' / '+a.n+'</b></div>'+bar(a.p,a.n,'mp')).join('')+'<p class="sm">獎勵：旅印 '+t.seals+'・晶鹽 '+t.salt+'</p><div class="acts">'+(t.ready?btn('領取紀念章',R(()=>kmClaim(i)),{c:'gold'}):btn(p.next==='eat'?'去自己的店':p.next==='fun'?'去玩小遊戲':'打開地圖',kmGo(p.next),{c:'ghost'}))+'</div>')+'</article>'}).join('')+'<p class="sm">類別進度不必重做，各路線可同時前進。旅印可在王國手札兌換家具。</p><div class="acts">'+btn('王國手札',kjOpen,{c:'gold'})+btn('返回',go('now'),{c:'ghost'})+'</div></section>'}
function kmQuick(){const s=KM.state(G),ready=KM.paths.filter((_,i)=>KM.current(G,i)?.ready).length,steps=s.tiers.reduce((a,b)=>a+b,0),j=G.kj?KJ.state(G):null,active=j?.active,comm=j?.commission;const line=active?KJ.chapters[active.c].routes[active.r]:comm?KJ.weekly[comm.r]:null;const quest=line?line.action+'・'+(active||comm).p+' / '+line.need:j?.done.length===4?'每週委託，想起來再做':'四段自由旅程，從一封來信開始';return '<div class="pl-quick"><div class="pl-qtitle"><b>想做什麼？</b><small>選一件喜歡的事，不必全部完成</small></div><div class="acts two">'+btn('王國生活誌',kmOpen,{c:'gold',s:ready?ready+' 項紀念章可領取':steps+' / 12 永久紀念章'})+btn('王國手札',kjOpen,{s:quest})+btn('冒險與探索',go('map'),{s:'找適合等級的地圖'})+btn('我的小店',kjGo('eat'),{s:eS()?'查看菜單、備貨與營業':'經營餐廳與雜貨店'})+'</div></div>'}
/* 店內手繪點陣向量：以既有 32×32 家具格為座標，不更動碰撞、旋轉或售價。 */
function plFurniture(k,dir,co){
 const P={wood:'#70492e',edge:'#422b27',shade:'#98633c',top:'#d39a58',light:'#edc083',brass:'#d5a44a',linen:'#f4e3bf',stone:'#676b77',stoneL:'#a7a9a9',dark:'#352f36',red:'#ae5343',fire:'#ed833a',sun:'#ffe098',leaf:'#4c874c',leafL:'#86b95c',leafD:'#315e3c',blue:'#8ac4d0',blueD:'#4a8295',glass:'#d4e4da'};
 const r=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+tint(P[c]||c,co)+'"/>';
 const R=(a)=>a.map(q=>r(...q)).join('');
 const table=( cloth=false)=>R([[4,20,6,10,'edge'],[22,20,6,10,'edge'],[5,22,4,7,'wood'],[23,22,4,7,'wood'],[3,14,26,8,'edge'],[4,15,24,4,cloth?'linen':'top'],[5,16,21,1,cloth?'#f8f0d8':'light'],[4,19,24,2,cloth?'red':'shade'],[12,17,9,1,cloth?'#c6ab85':'shade']]);
 const chair=()=>R([[10,1,12,15,'edge'],[11,2,10,10,'wood'],[12,3,8,7,'top'],[13,4,6,1,'light'],[11,12,10,3,'shade']]);
 let g='';
 switch(k){
 case 'seat':case 'cloth':case 'sofa':
  if(dir)return '';g=(k==='sofa'?R([[4,2,24,14,'edge'],[5,3,22,10,'#466480'],[6,4,20,2,'#91b1cc'],[4,12,24,3,'#2e4359']]):chair())+table(k!=='seat');
  if(k!=='seat')g+=R([[15,12,5,4,'dark'],[16,12,3,3,'linen'],[17,12,2,1,'sun']]);break;
 case 'till':g=R([[2,11,28,18,'edge'],[3,15,26,13,'wood'],[6,17,20,9,'shade'],[7,18,18,1,'top'],[2,9,28,6,'edge'],[3,10,26,3,'top'],[4,11,23,1,'light'],[17,4,11,8,'dark'],[18,5,9,3,'brass'],[20,6,5,1,'sun'],[18,9,8,2,'shade'],[5,7,7,3,'linen'],[6,8,5,1,'#c0ae8a']]);break;
 case 'stove':case 'range':case 'fire':
  g=R([[3,8,26,22,'dark'],[4,9,24,20,'stone'],[4,9,24,3,'stoneL'],[5,13,8,3,'stoneL'],[17,13,9,2,'stoneL'],[6,17,20,11,'dark'],[7,18,18,9,'edge'],[9,22,14,5,'fire'],[13,20,6,7,'fire'],[14,22,4,5,'sun'],[4,28,24,1,'stoneL'],[11,2,10,6,'dark'],[12,3,8,4,'stone']]);
  if(k==='range')g+=R([[5,3,5,4,'stoneL'],[22,3,5,4,'stoneL'],[5,6,22,2,'dark'],[15,17,2,11,'stone']]);break;
 case 'shelf':case 'book':case 'glass':{
  g=R([[2,2,28,28,'edge'],[3,3,26,26,'wood'],[5,4,22,24,'dark'],[4,3,24,2,'top'],[5,12,22,2,'shade'],[5,21,22,2,'shade'],[4,28,24,1,'top']]);
  for(let y=5;y<24;y+=9)for(let i=0;i<3;i++){const x=6+i*7,h=4+(i+y)%3,c=['red','brass','blue','leaf','linen'][(i+y)%5];g+=R([[x,y+6-h,5,h,'edge'],[x+1,y+7-h,3,h-1,c],[x+1,y+7-h,1,2,'light']])}
  if(k==='glass')g+=R([[4,4,1,24,'glass'],[27,4,1,24,'glass'],[5,5,6,1,'glass'],[17,14,6,1,'glass']]);break}
 case 'plant':g=R([[9,19,14,11,'edge'],[10,20,12,9,'red'],[11,21,10,3,'#db9764'],[8,18,16,3,'edge'],[9,19,14,1,'top'],[14,7,4,12,'leafD'],[13,2,7,8,'leafD'],[14,3,5,5,'leafL'],[5,6,9,7,'leafD'],[6,7,7,4,'leaf'],[18,6,9,8,'leafD'],[19,7,7,5,'leafL'],[10,12,8,4,'leaf'],[16,11,7,4,'leaf']]);break;
 case 'lamp':g=R([[8,27,16,3,'edge'],[9,27,14,1,'brass'],[14,12,4,15,'edge'],[15,13,2,14,'brass'],[8,2,16,11,'edge'],[9,3,14,9,'brass'],[11,4,10,7,'sun'],[13,4,2,6,'linen'],[8,12,16,1,'shade']]);break;
 case 'rug':g=R([[1,6,30,22,'edge'],[2,7,28,20,'red'],[3,8,26,18,'brass'],[4,9,24,16,'#a64350'],[6,11,20,12,'#bf6272'],[9,13,14,8,'red'],[12,15,8,4,'sun'],[14,13,4,8,'brass'],[2,5,2,1,'linen'],[7,5,2,1,'linen'],[13,5,2,1,'linen'],[19,5,2,1,'linen'],[25,5,2,1,'linen']]);break;
 case 'ice':g=R([[3,7,26,23,'dark'],[4,8,24,21,'blueD'],[5,14,22,14,'blue'],[6,15,20,2,'glass'],[3,6,26,8,'dark'],[4,7,24,5,'glass'],[5,8,22,1,'linen'],[13,13,6,4,'dark'],[14,13,4,2,'brass']]);break;
 default:return ''
 }
 return '<g>'+g+'</g>'
}
function plPeace(look){const l=typeof look==='object'?look.l:look,p=lkP(cleanLk(l));return {l:lkMk(p.b,{...p,w:0,s:0}),d:typeof look==='object'?look.d||0:0}}
/* 新增的原創場景與怪物；尚未重畫的仍走原圖集，所有玩法與座標不變。 */
const PL_SCENES=new Set('city forest plain port village cave beach mount desert swamp volcano snow'.split(' '));
const PL_MONSTERS=new Set('slime chick acorn hare caterp pumpkin onion dog stump boar mossball shroom'.split(' '));
