/* 王國生活：可並行地方故事、地方食材、店鋪客群與經營分析。既有存檔五版不變。 */
const LWorld=(()=>{
 const towns={
 crown:{name:'銀冠城',npc:'麵包店老闆',rare:'王都金麥粉',fl:'香',alt:'鮮',recipe:['金麥香菇焗餅','焗',['麵粉','蘑菇','起司','王都金麥粉']],ingredient:[14,'香'],
 chapters:[
 ['空掉的麵包籃','城門邊的麵包籃突然少了一半。老闆發現麥車到了城外就折返了。','替麥車清出道路','車伕終於敢進城，衛兵也來買午飯。','為排隊的人準備熱食','老闆借了你一排籃子，工人們認得這家店。'],
 ['誰得到最後一塊麵包','麥車恢復後，老闆卻收到兩張相互矛盾的訂單：公會想包下麵包，街坊要求保留平價份量。','向城裡兩位街坊打聽供應','找到另一批金麥，老闆保留公會的長期供應。','端出街坊喜歡的香味','街坊寫下各家食譜，老闆決定讓小店輪流供餐。'],
 ['廣場的共食桌','退休的老騎士搬來木桌。廣場正準備第一場不必付入場費的共食會。','巡守連接農場的路','老騎士把你的名字寫在運糧名單上，從此旅隊更常在這裡休息。','完成一班共食會餐點','廣場的人記住了你的桌子，老闆將金麥焗餅交給新一代掌廚。']]},
 sail:{name:'白帆港',npc:'補漁網的老水手',rare:'潮汐紫海鹽',fl:'鹹',alt:'鮮',recipe:['潮鹽清蒸魚','蒸',['白魚','檸檬','鹽','潮汐紫海鹽']],ingredient:[16,'鹹鮮'],
 chapters:[
 ['沒有回港的漁籃','老水手一早沒見到熟悉的魚船。退潮後，海岸露出幾截損壞的浮標。','查看港外的浮標','船主換了航道，水手們重新畫了安全航線。','替等船的家人供餐','餐桌成為等待消息的地方，港口的人開始互相照應。'],
 ['潮水留下的味道','漁網修好了，紫色海鹽卻無人會用。有人想賣給商船，有人想留給小餐館。','在港邊釣魚，查看潮水的物資','老水手找回舊鹽罐，港口商船願意幫忙運送。','讓港民先嚐一口新味道','小餐館收齊了配方，大家願意一同分享海鹽。'],
 ['燈塔下的晚飯','一艘船終於在傍晚回來。船員們要在下一次出航前聚餐。','維護港外的安全路線','船隊將你的航路記號畫在帆上，歡迎旅人靠岸。','在店裡迎接返航的人','水手唱起老歌，把潮鹽清蒸魚的食譜留在港口。']]},
 leaf:{name:'青葉村',npc:'養蜂人',rare:'月露花蜜',fl:'甜',alt:'香',recipe:['月露蜜烤南瓜','烤',['南瓜','奶油','月露花蜜']],ingredient:[18,'甜香'],
 chapters:[
 ['傾倒的蜂箱','巨木林來了一群野豬，養蜂人把蜜蜂暫時移進村子。','保護村外採蜜路','蜂箱重新立起來，獵人們開始去村店歇腳。','為搬運蜂箱的人供餐','村民分工打掃蜂房，把第一批蜜送到小店。'],
 ['花在夜裡盛開','花蜜比以往更香。一些孩子想保留花田，商人卻提出收購整批花蜜。','記錄花田的變化','花田被列入村民輪流巡視的地方。','把甜味分享給村民','孩子們把食譜寫成木牌，店家同意保留村民的份量。'],
 ['樹根下的宴席','養蜂人找到失散的蜂后。村裡搭起棚子，邀請走過這裡的人一起吃飯。','沿村外巡查蜂群歸路','採蜜路更穩定，獵人與採集者常來交易。','替蜂農辦一班宴席','蜂農留下一小罐月露花蜜，教你做村子的蜜烤南瓜。']]},
 gold:{name:'金沙城',npc:'地毯商人',rare:'日焰香料',fl:'辣',alt:'香',recipe:['日焰炙牛肉','煎',['牛肉','洋蔥','胡椒','日焰香料']],ingredient:[17,'辣香'],
 chapters:[
 ['水袋與空駝鈴','地毯商人等不到運來香料的商隊，市集上的水也變得珍貴。','為商隊確認城外路況','駝隊順利到達，香料交易恢復，旅人敢在此歇腳。','替市集工人送熱食','商人借出遮陽棚，水池旁有了免費歇息的位子。'],
 ['兩條香料路','南邊販子想要獨家收購香料，另一批小商人願意交換各自的秘方。','查清香料的來源','老商人把來源寫進商隊的交易帳本。','用辛香料理招待小販','小販交換餐桌上的做法，香料不再只有一家掌握。'],
 ['綠洲的長桌','水池旁的棚子終於搭好了，商隊要在出發前吃一頓飯。','巡查返程的商道','駝鈴重新響遍市集，商旅會記得這裡的長桌。','完成一班綠洲晚餐','商人把日焰炙牛肉的配方交給你，願意留一小批香料。']]},
 star:{name:'星塔城',npc:'修路燈的工人',rare:'星露薄荷',fl:'甜',alt:'香',recipe:['星露莓茶','沖泡',['茶葉','莓果','檸檬','星露薄荷']],ingredient:[15,'香甜'],
 chapters:[
 ['熄掉的第三盞燈','工人把三盞壞燈排在塔底。夜裡的學生開始不敢單獨回家。','查看城外的魔力異常','工人找到破裂導管，燈重新亮起來。','為夜班學徒準備吃的','學生把小店當成夜路上的集合點。'],
 ['燈光裡的薄荷','學徒發現夜露凝成薄荷樣的結晶，教授想收藏，工人想試著泡茶。','向城裡的研究者與工人打聽','塔方准許固定採樣，研究者記下你的經驗。','端出學生喜歡的甜味','學徒試出適合茶水的配方，工人將一份留下。'],
 ['不熄燈的街道','修好的路燈照著長街。工人提議讓最後一間店為晚歸者留盞燈。','檢查城外燈線','塔方建立巡燈隊，研究者和旅人常在長街停留。','完成一班夜燈茶會','工人把星露莓茶寫在路燈下的新告示牌上。']]},
 bay:{name:'藍灣港',npc:'倉庫管理員',rare:'霧灣鮮藻',fl:'鮮',alt:'鹹',recipe:['霧灣海藻湯','煮',['貝肉','豆腐','白魚','霧灣鮮藻']],ingredient:[16,'鮮鹹'],
 chapters:[
 ['沒有地址的箱子','倉庫堆著幾十箱沒貼地址的海貨，管理員不知道該送去哪裡。','沿城外找回遺失的貨單','貨單被找回，碼頭工人能按時下班。','替加班的搬運工供餐','工人一起整理標記，很快便找到多數物主。'],
 ['海霧裡的貨源','一批海藻比以前稀少，船主願意供貨，卻想提高價格。','在內灣釣魚，查看海貨產地','管理員與船主訂下清楚的共同清單。','讓工人試吃鮮味料理','工人選出最合胃口的搭配，商會同意保留小份供應。'],
 ['不再堆積的港灣','第一批箱子運清後，管理員想招待所有一起幫忙的人。','巡查貨運離港路線','港口恢復穩定運輸，旅商更常停靠。','完成一班碼頭宴席','管理員把霧灣海藻湯的食譜送給你，箱上的號碼終於排齊。']]},
 palm:{name:'椰風島',npc:'賣椰子的大叔',rare:'火山椰糖',fl:'辣',alt:'甜',recipe:['火山椰糖蝦','炒',['蝦子','辣椒','胡椒','火山椰糖']],ingredient:[16,'甜香'],
 chapters:[
 ['營火少了一堆','島民發現海岸營火少了柴，火山附近又不太安靜。','確認島外的採集路','島民能沿安全路線採柴，營火逐一復燃。','給守火的人送餐','守火的人不再挨餓，願意多留一盞火給旅人。'],
 ['火山糖的香氣','椰糖放在熱石旁，竟有了獨特的煙香。島民正討論如何分配它。','查看城外的熱石與椰林','大叔找到可以安全烘糖的地方，採集者輪流使用。','讓島民品嚐辛香料理','舞者與漁夫選出一道甜辣搭配，攤販開始共享配方。'],
 ['一整晚的鼓聲','火山安靜下來，舞者約好在營火邊跳舞，大家都想好好吃一餐。','留意島外路線','收尾的巡查讓大家安心，旅客將鼓聲傳到海的另一邊。','完成一班營火晚宴','大叔送上火山椰糖蝦的食譜，營火旁有了新招牌。']]},
 bell:{name:'鐘樓城',npc:'修鐘的學徒',rare:'齒輪城煙燻鹽',fl:'香',alt:'鹹',recipe:['鐘樓煙燻羊排','烤',['羊肉','香草','馬鈴薯','齒輪城煙燻鹽']],ingredient:[17,'香鹹'],
 chapters:[
 ['慢了六分鐘的鐘','城裡的鐘突然慢了六分鐘，工匠們每天都錯過午飯。學徒懷疑舊工廠出了問題。','確認城外的工匠道路','學徒找到可替換的零件，鐘重新準時。','給工匠準備熱餐','工匠不再趕時間，午飯變成交流修理心得的時間。'],
 ['廢料裡的煙燻鹽','一批老工具旁有密封木盒。裡面是以前工匠吃飯時用的煙燻鹽。','向工坊的兩位居民詢問配方','學徒找回配方，工坊留下原樣的煙燻方式。','讓工匠品嚐復刻料理','工人重新調出熟悉的味道，學徒多了一份完整筆記。'],
 ['鐘響十二下','鐘樓修復，工匠決定每次完工時一起吃一頓飯。','巡查運送工具的道路','通道更加安穩，外地工匠願意來城裡學習。','完成一班工匠聚餐','學徒把煙燻羊排寫進工會食譜，鐘響時會想起你的店。']]}
 };
 const aftermath={
 crown:[['新來的麥車','有個年輕車伕第一次送貨到王都，想知道哪條路值得信任。','車伕把新路記進送貨簿。','他從餐桌問到本地商家的地址，隔天順利交貨。'],['空椅子的來客','老騎士說廣場的長桌要替遠方的訪客留兩個位置。','你帶回沿途消息，老騎士替來客寫了路線。','新來的訪客留下兩封給家人的信。'],['最後一爐','麵包店老闆開始教一位新學徒守最後一爐。','學徒跟著你認識麥子的來源。','他把第一份做成功的焗餅拿來與你分享。']],
 sail:[['海霧中的舊帆','水手發現一面舊帆，想知道是不是去年失聯的漁船。','沿岸的線索讓他找回舊船的主人。','等消息的家人在熱湯前聊起海上的往事。'],['孩子的航海圖','撿貝殼的小女孩拿著畫了一半的航海圖。','你替她補上沿岸可停靠的地方。','她把餐桌的魚形花紋畫在地圖旁。'],['返航的鐘聲','今晚海風很弱，船隊準備提早回港。','海岸的標記已確認安全。','老水手提前訂好下一回聚餐的座位。']],
 leaf:[['第一箱春蜜','蜂房收成後，養蜂人的孩子想親自送去村口。','你陪他確認蜂箱的路。','孩子帶回大家對蜜烤南瓜的評語。'],['樹根邊的腳印','夜裡出現陌生腳印，獵人拿不定主意。','足跡被認出是從遠處搬來的採集者。','新住戶在餐桌認識幾位鄰居。'],['花田換季','暗精靈的花田又開了一批新花。','村民把花田旁的新採集點記下。','花農端了一杯花茶，感謝你留了位子。']],
 gold:[['駝隊的換班','新的商隊首領年紀很輕，擔心認錯過夜處。','你補上商道的休息點。','年輕首領在桌上與其他商人交換路訊。'],['市集的午睡','白日太熱，市集工人想重新安排輪班。','找到一處能遮陽的供應點。','工人分享午飯，訂下合理的換班時間。'],['一袋舊香料','地毯商人收到一袋不同尋常的乾香料。','確認了採集來源，商人願意少量試賣。','主廚保留試作筆記，商人把配方放在櫃台。']],
 star:[['夜間的自習室','學生借用已亮燈的長街準備考試。','路燈工人核對完城外導管。','大家在茶桌邊互相抽考，終於放心回家。'],['教授的樣本盒','教授想把一份星露樣本送給遠方的同事。','採集點更清楚了，他能保留原地紀錄。','學徒試喝星露茶，寫下新的觀察筆記。'],['路燈下的約定','工人說一對遠道而來的友人要在長街碰面。','你確認了他們回城的路線。','友人坐在窗邊重聚，留下一張合照。']],
 bay:[['借來的帳冊','商會會長借來舊帳冊，有幾張貨單尚未核對。','管理員重新對上運貨標記。','搬運工在餐桌認出漏寫的貨主。'],['霧散的清晨','碼頭有一艘早到的小船，船員還沒吃早飯。','卸貨處的路線已清理。','他們吃過後留下下一次靠港時間。'],['不見的木牌','貨箱上的小木牌被雨淋掉，大家正重寫它們。','找到附近遺失的牌子。','工人邊吃邊分配工作，趕上裝船。']],
 palm:[['鼓手的新歌','營火旁的新鼓手想知道以前的祭舞怎麼跳。','你把安全採集路上的見聞帶回。','島民唱起舊歌，鼓手記下了節拍。'],['午後的椰林','大叔想把剛摘的椰子分給新到島上的人。','椰林的採集點已清楚。','桌上多了旅人的笑聲，大叔決定再留一籃。'],['安靜的火山','火山今天格外安靜，偏偏旅人仍然害怕。','你記下城外狀況，大家放下心來。','島民在一頓飯裡說起安穩度過的夜晚。']],
 bell:[['晚了一刻的午餐','學徒忙著修鐘，忘了輪班工人的午飯。','送工具的路線重新整理好了。','工人把輪流休息的時間抄到鐘樓下。'],['學徒的第一只鐘','一位新學徒終於裝好自己的第一只錶。','你協助確認舊工坊的材料來源。','師傅在餐桌替他祝賀，讓他自己收好錶。'],['運河的夜燈','火精靈說夜裡船班又增加了。','沿岸的通道與採集點已記下。','船員在開工前來吃熱飯，約好輪流掌燈。']]
 };
 const pathGoals={crown:[['kill',3],['talk',2],['kill',5]],sail:[['ev',2],['fish',3],['ev',4]],leaf:[['kill',3],['ev',3],['kill',5]],gold:[['ev',2],['ev',3],['kill',4]],star:[['ev',2],['talk',2],['ev',4]],bay:[['ev',2],['fish',3],['ev',4]],palm:[['kill',3],['ev',3],['ev',4]],bell:[['ev',2],['talk',2],['kill',4]]};
 const themes={none:['自然來客','不限客群，保留原本來客分布',null],travel:['旅人食堂','提高商人、衛兵、碼頭工人來訪機會','商人 衛兵 工人'],local:['街坊小館','提高偏好當地味道的顧客機會','地方'],tea:['甜點茶屋','提高愛甜客人機會','甜']};
 const int=(v,m=9999)=>Number.isFinite(+v)?Math.min(m,Math.max(0,Math.floor(+v))):0;
 function state(g){let s=g.lw;if(!s||s.v!==1||typeof s!=='object')s=g.lw={v:1,t:{},training:{}};if(!s.t||typeof s.t!=='object'||Array.isArray(s.t))s.t={};if(!s.training||typeof s.training!=='object')s.training={};return s}
 function town(g,k){if(!towns[k])return null;const s=state(g);let t=s.t[k];if(!t||typeof t!=='object'||Array.isArray(t))t=s.t[k]={done:[],a:null,stock:0,visits:0,forage:0};if(!Array.isArray(t.done))t.done=[];t.done=t.done.slice(0,3).filter(x=>x===0||x===1);t.stock=int(t.stock,30);t.visits=int(t.visits,50);t.forage=int(t.forage,3);if(t.a){if(t.a.i!==t.done.length||t.a.i>=3||![0,1].includes(t.a.r))t.a=null;else t.a.p=int(t.a.p,need(t.a.i,t.a.r,k))}if(t.co&&(![0,1].includes(t.co.r)||t.done.length!==3||!Number.isInteger(t.co.w)))delete t.co;else if(t.co)t.co.p=int(t.co.p,t.co.r===0?4:6);return t}
 const need=(i,r,k)=>r===0?(pathGoals[k]?.[i]?.[1]||[3,3,5][i]):[3,3,1][i];
 const kind=(i,r,k)=>r===0?(pathGoals[k]?.[i]?.[0]||(i===1?'ev':'kill')):(i===2?'shift':'sale');
 function choose(g,k,r){const t=town(g,k);if(!t||t.a||t.done.length===3||![0,1].includes(r))return false;t.a={i:t.done.length,r,p:0};return true}
 const week=()=>Math.floor((Date.now()/864e5+3)/7);
 function commission(g,k,r,w=week()){const t=town(g,k);if(!t||t.done.length!==3||t.co||!Number.isInteger(w)||(Number.isInteger(t.last)&&t.last>=w)||![0,1].includes(r))return false;t.last=w;t.co={r,p:0,w};return true}
 function changeCommission(g,k){const t=town(g,k),c=t?.co;if(!c)return false;t.co={w:c.w,r:1-c.r,p:0};return true}
 function claim(g,k){const t=town(g,k),c=t?.co;if(!c||c.p<(c.r===0?4:6))return null;delete t.co;const n=Math.min(30-t.stock,t.done[2]===0?5:4);t.stock+=n;const res={w:c.w,r:c.r,n};t.lastResult=res;return res}
 function vignette(k,w){return aftermath[k][((w%3)+3)%3]}
 function record(g,k,key,n=1,fl,unique){if(!towns[k]||!Number.isFinite(n)||n<=0)return;const t=town(g,k),a=t.a;if(a&&kind(a.i,a.r,k)===key&&(key!=='sale'||fl===towns[k].fl||fl===towns[k].alt)){if(key==='talk'){a.seen=Array.isArray(a.seen)?a.seen.slice(0,12):[];if(typeof unique==='string'&&!a.seen.includes(unique)){a.seen.push(unique);a.p=int(a.p+1,need(a.i,a.r,k))}}else a.p=int(a.p+n,need(a.i,a.r,k))}
  if(t.co&&((t.co.r===0&&key==='ev')||(t.co.r===1&&key==='sale'&&(fl===towns[k].fl||fl===towns[k].alt))))t.co.p=int(t.co.p+n,t.co.r===0?4:6);
  if(key==='ev'&&t.done.length){const interval=t.done[1]===0?3:4;let v=t.forage+int(n,20);t.stock=int(t.stock+Math.floor(v/interval),30);t.forage=v%interval}}
 function finish(g,k){const t=town(g,k),a=t?.a;if(!a||a.p<need(a.i,a.r,k))return null;t.done.push(a.r);t.a=null;const n=Math.min(30-t.stock,3+a.i);t.stock+=n;return {i:a.i,r:a.r,n}}
 function transfer(g,k,E,space,n=5){const t=town(g,k);if(!t||!E||!t.done.length)return 0;const q=Math.min(t.stock,int(space),int(n));if(q){t.stock-=q;E.ing=E.ing||{};const key=towns[k].rare;E.ing[key]=int(E.ing[key])+q}return q}
 function theme(E){return Object.hasOwn(themes,E.lwTheme)?E.lwTheme:'none'}
 function demand(g,k){const t=town(g,k),d=towns[k];return t?.done.length?(t.done[0]===0?d.fl:d.alt):null}
 function weight(g,k,E,c,localFlavor){const th=theme(E),local=towns[k]?.fl||localFlavor,pre=demand(g,k);let w=1;if(pre===c[1])w*=1.45;const t=town(g,k);if(t?.done[1]===1&&towns[k].alt===c[1])w*=1.25;if(t?.visits>=8&&pre===c[1])w*=1.15;if(th==='travel'&&/商人|衛兵|工人/.test(c[0]))w*=2.2;if(th==='local'&&local===c[1])w*=2.2;if(th==='tea'&&c[1]==='甜')w*=2.2;return w}
 function visit(g,k,s){const t=town(g,k);if(t&&t.done.length&&s>=3){t.visits=int(t.visits+1,50);return t.visits}return 0}
 function train(g,ks){const s=state(g);for(const k of new Set(ks))s.training[k]=int(int(s.training[k],3)+1,3)}
 function credit(g,k){return int(state(g).training[k],3)===3}
 function useCredit(g,k){if(credit(g,k))state(g).training[k]=0}
 return {towns,themes,state,town,need,kind,choose,record,finish,transfer,theme,demand,weight,visit,train,credit,useCredit,commission,changeCommission,claim,week,vignette};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=LWorld;

/* 與既有遊戲介接。限量食材不進一般市場，研究菜式仍由原本 dJudge 計算。 */
function lwInstall(){
 for(const [k,d] of Object.entries(LWorld.towns)){
   ING[d.rare]={p:d.ingredient[0],f:d.ingredient[1],t:k,limited:1};
   if(!SPC.includes(d.rare))SPC.push(d.rare);
   if(!eRCP.some(r=>r.n===d.recipe[0]))eRCP.push({n:d.recipe[0],m:d.recipe[1],L:d.recipe[2].slice(),w:d.name})
 }
}
function lwNear(t){return Object.values(TOWN[t]?.x||{}).filter(k=>MAP[k])}
function lwField(key,map){if(!G?.h||!MAP[map])return;for(const k of Object.keys(LWorld.towns))if(lwNear(k).includes(map)){
 const t=LWorld.town(G,k),before=t.stock;LWorld.record(G,k,key);if(t.stock>before)say('找到 '+LWorld.towns[k].rare+' ×'+(t.stock-before)+'，已收進地方手札。','loot')
}}
function lwFish(map){if(LWorld.towns[map])LWorld.record(G,map,'fish');else lwField('fish',map)}
function lwTalk(t,n){if(LWorld.towns[t])LWorld.record(G,t,'talk',1,null,n)}
function lwSale(E,d){if(!G?.h||!E||!d)return;const k=eTown(E);if(LWorld.towns[k])LWorld.record(G,k,'sale',1,dJ(d).top[0])}
function lwVisitOption(E,S){const k=eTown(E),d=LWorld.towns[k];if(!d||!LWorld.town(G,k).done.length||S.lwGuest||S.t<12)return null;
 if(S.lwGuestRoll==null)S.lwGuestRoll=R01()<(LWorld.town(G,k).done[2]===1?.75:.45);if(!S.lwGuestRoll)return null;
 const f=(FOLK[k]||[]).find(o=>o.n===d.npc);if(!f)return null;S.lwGuest=1;
 return {ty:[d.npc,LWorld.demand(G,k)||d.fl,48,1.1,0],jl:[FJ[d.npc.length%FJ.length],lookOf(k,d.npc)],nm:d.npc,lw:k,dine:1,bh:'chat'}
}
function lwCost(d,g){return d?.L?sum(d.L.map(k=>ING[k]?.p||0)):(GDS[g]?.p||0)}
function lwPaid(S,E,c,s,z){
 if(S.sg)return;
 const d=c.w?.d,g=c.w?.g;if(d)lwSale(E,d);
 if(c.lw){const n=LWorld.visit(G,c.lw,s);if(n&&[1,3,8,15].includes(n))srSay(LWorld.towns[c.lw].npc+'：「我會再來。這裡的味道，我記得。」')}
 const L=S.lwLedger||(S.lwLedger={cost:0,dishes:{},guests:{}});
 const cost=lwCost(d,g);L.cost+=cost;
 const key=d?'d:'+d.id:'g:'+g, a=L.dishes[key]||(L.dishes[key]={name:d?.n||g,n:0,z:0,cost:0});a.n++;a.z+=z;a.cost+=cost;
 const name=c.ty?.[0]||'其他',q=L.guests[name]||(L.guests[name]={n:0,star:0});q.n++;q.star+=s;
}
function lwMiss(S,c,reason){if(!S||S.sg)return;const L=S.lwMiss||(S.lwMiss={seat:0,menu:0});L[reason]=(L[reason]||0)+1}
function lwEnd(S,E,wage){
 if(S.sg)return;
 const av=S.n?S.sum/S.n:0,k=eTown(E),L=S.lwLedger||{cost:0,dishes:{},guests:{}};
 if(S.n>=3&&av>=3){if(LWorld.towns[k])LWorld.record(G,k,'shift');LWorld.train(G,E.cr||[])}
 const r={time:Date.now(),n:S.n,lost:S.lost,stars:+av.toFixed(1),gross:S.z+S.tip,wage,cost:L.cost,gain:S.z+S.tip-wage-L.cost,dishes:Object.values(L.dishes).sort((a,b)=>b.z-a.z).slice(0,12),guests:Object.entries(L.guests).sort((a,b)=>b[1].n-a[1].n).slice(0,8),miss:S.lwMiss||{seat:0,menu:0},theme:LWorld.theme(E)};
 E.lwReports=[r,...(Array.isArray(E.lwReports)?E.lwReports:[])].slice(0,8)
}
function lwRef(k){const d=LWorld.towns[k],t=LWorld.town(G,k);if(!d)return '';if(!t.done.length)return '<div class="lw-card"><b>有一段新的地方故事</b><p>'+d.chapters[0][1]+'</p><div class="acts">'+btn('聽聽下文',()=>lwOpen(k),{c:'gold'})+'</div></div>';const i=t.done.length-1,r=t.done[i],ch=d.chapters[i];return '<div class="lw-card"><b>地方故事・'+d.name+'</b><p>「'+ch[3+r*2]+'」</p>'+(t.visits?'<p class="sm">在你的餐廳碰過 '+t.visits+' 次。'+(t.visits>=8?'已經是熟面孔，會讓更多相同口味客人來店。':t.visits>=3?'開始把這裡當作熟悉的小店。':'還記得最近那頓飯。')+'</p>':'')+'<div class="acts">'+btn('查看後續',()=>lwOpen(k),{c:'gold'})+'</div></div>'}
let LW_TAB='';
function lwOpen(k){
 if(!G||!G.h||F||G.dg||G.idle||SR||PT.role==='guest')return;
 LW_TAB=LWorld.towns[k]?k:LWorld.towns[G.at]?G.at:'';V='now';SUB='';PLAY={k:'living'};MSG=[];save();render();scrollTo(0,0)
}
function lwQuick(){
 if(!G?.h)return '';const near=Object.keys(LWorld.towns).filter(k=>lwNear(k).includes(G.at)),k=LWorld.towns[G.at]?G.at:near.find(k=>LWorld.town(G,k).a)||near[0];
 const t=k&&LWorld.town(G,k),d=k&&LWorld.towns[k];
 return '<div class="acts">'+btn('王國地方故事',()=>lwOpen(k),{c:'gold',s:d?(d.name+'・'+(t.done.length===3?'地方已留下你的故事':d.chapters[t.done.length][0]+(t.a?'・'+t.a.p+'/'+LWorld.need(t.a.i,t.a.r,k):''))):'八座城鎮、地方食材、不同的故事',dis:!!G.dg||!!G.idle||!!SR||PT.role==='guest'})+'</div>'
}
function lwGoTown(k){V='map';PLAY=null;SUB='';MSG=[];render();scrollTo(0,0)}
function lwFinish(k){
 if(G.at!==k)return;
 const x=LWorld.finish(G,k);if(!x)return;
 const d=LWorld.towns[k],ch=d.chapters[x.i],s=KJ.state(G);s.seals=Math.min(1000,s.seals+(x.i===2?3:1));
 say(ch[3+x.r*2]+(x.n?' 收到 '+d.rare+' ×'+x.n+'，以及旅印。':' 收到旅印（地方食材庫存已滿）。'),'loot')
}
function lwRecipe(E,k){
 const d=LWorld.towns[k],t=LWorld.town(G,k);if(!E||!t.done.length||E.menu.length>=12||E.menu.some(x=>x.n===d.recipe[0]||x.m===d.recipe[1]&&x.L.length===d.recipe[2].length&&d.recipe[2].every(y=>x.L.includes(y))))return false;
 const a={id:wTx().slice(0,8),n:d.recipe[0],m:d.recipe[1],L:d.recipe[2].slice(),on:E.menu.filter(x=>x.on).length<8?1:0,x:0,p:0};a.p=dV(a);E.menu.push(a);(E.kr=E.kr||{})[a.n]=1;say('已登錄「'+a.n+'」。','loot');return true
}
function lwRecipeUI(k,E){
 const d=LWorld.towns[k],t=LWorld.town(G,k);if(!t.done.length)return '';
 const own=E&&E.menu.some(x=>x.n===d.recipe[0]||x.m===d.recipe[1]&&x.L.length===d.recipe[2].length&&d.recipe[2].every(y=>x.L.includes(y)));
 return '<div class="lw-card"><h3>地方食譜與食材</h3><b>'+d.recipe[0]+'</b><p>'+d.recipe[1]+'・'+d.recipe[2].join('、')+'</p><p class="sm">主味：'+dJ({m:d.recipe[1],L:d.recipe[2]}).top[0]+'・'+dJ({m:d.recipe[1],L:d.recipe[2]}).st+' 星</p><p>地方手札：'+t.stock+' / 30 '+d.rare+'。完成故事可得；此後在附近每探索 '+(t.done[1]===0?3:4)+' 次再取得 1 份，不必等每日重置。</p>'+(E?'<div class="acts two">'+btn(own?'食譜已登錄':'登錄至目前的店',R(()=>lwRecipe(E,k)),{dis:own||E.menu.length>=12,s:esc(E.nm)})+btn('搬入目前的店',R(()=>{const n=LWorld.transfer(G,k,E,eCap(E)-eHave(E));if(n)say('已搬入 '+n+' 份。','loot')}),{dis:!t.stock||eHave(E)>=eCap(E),s:'最多 5 份・庫存 '+(E.ing[d.rare]||0)})+'</div>':'<p class="sm">未開餐廳也能保留食譜與食材，日後再使用。</p>')+'</div>'
}
function lwPanel(){
 const k=LW_TAB,d=LWorld.towns[k],E=eS(),list=Object.keys(LWorld.towns);
 if(!d)return '<section class="top"><h1>王國地方故事</h1><p class="lead">每座城市都有自己的居民和生活。沒有主線順序、沒有活動期限。</p><div class="lw-grid">'+list.map(k=>{const t=LWorld.town(G,k);return btn(LWorld.towns[k].name,()=>{LW_TAB=k;render();scrollTo(0,0)},{c:'gold',s:t.done.length+' / 3 段・'+LWorld.towns[k].npc})}).join('')+'</div><div class="acts">'+btn('返回',go('now'),{c:'ghost'})+'</div></section>';
 const t=LWorld.town(G,k),i=t.done.length,ch=d.chapters[i],a=t.a,near=lwNear(k).map(m=>MAP[m].n).join('、'),local=G.at===k;
 const history=t.done.map((r,j)=>'<div class="lw-history"><b>第 '+(j+1)+' 段 '+d.chapters[j][0]+'</b><small>'+d.chapters[j][3+r*2]+'</small></div>').join('');
 let body='';
 if(i<3){
  body='<div class="lw-card"><h2>第 '+(i+1)+' 段：'+ch[0]+'</h2>'+(i?'<p class="note">上一次：'+d.chapters[i-1][3+t.done[i-1]*2]+'</p>':'')+'<p class="lead">'+ch[1]+'</p><p class="sm">來自 '+d.npc+' 的消息。不論走哪條路，故事都會繼續。'+(i===0?' 選擇會改變地方客群口味。':i===1?' 走訪路線加快食材採集；餐廳路線增加另一種地方客群。':' 外出路線增加後續委託食材；宴席讓熟客更常回訪。')+'</p>';
  const desc=r=>r===0?({ev:'在 '+near+' 探索 '+LWorld.need(i,r,k)+' 次',kill:'在 '+near+' 打倒 '+LWorld.need(i,r,k)+' 隻魔物',talk:'在'+d.name+'與 '+LWorld.need(i,r,k)+' 位不同的居民交談',fish:'在'+d.name+'或相鄰釣魚點釣 '+LWorld.need(i,r,k)+' 條魚'}[LWorld.kind(i,r,k)]):(i===2?'在'+d.name+'的店完成一班 ≥3 位客人、平均 ≥3 星':'在'+d.name+'的店賣出 '+LWorld.need(i,r,k)+' 道主味為'+d.fl+'或'+d.alt+'的料理（含離線營業）');
  if(!a)body+='<div class="acts">'+[0,1].map(r=>btn(ch[2+r*2],R(()=>{if(local)LWorld.choose(G,k,r)}),{c:'pri',s:desc(r),dis:!local})).join('')+'</div>'+(!local?'<p class="sm">到達'+d.name+'後可接受這段故事。</p>':'');
  else body+='<b>'+ch[2+a.r*2]+'</b><p>'+desc(a.r)+'</p><p>進度 '+a.p+' / '+LWorld.need(i,a.r,k)+'</p>'+bar(a.p,LWorld.need(i,a.r,k),'mp')+'<div class="acts">'+(a.p>=LWorld.need(i,a.r,k)?btn(local?'與'+d.npc+'談談結果':'返回'+d.name+'交付',local?R(()=>lwFinish(k)):lwGoTown,{c:'gold'}):a.r===1&&local?btn('去餐廳',go('now','eat'),{c:'pri'}):a.r===0&&local&&LWorld.kind(i,a.r,k)==='talk'?btn('到街上找居民',go('now'),{c:'pri'}):a.r===0&&local&&LWorld.kind(i,a.r,k)==='fish'?btn('去港邊釣魚',go('now','fish'),{c:'pri'}):btn('打開地圖',lwGoTown,{c:'pri'}))+btn('改走另一條路（重設本段）',R(()=>{if(local)t.a=null}),{c:'ghost',dis:!local})+'</div>';
  body+='</div>'
 }else{
  const v=LWorld.vignette(k,t.co?.w??LWorld.week()),old=t.lastResult;
  body='<div class="lw-card"><h2>故事留下來了</h2><p>'+d.name+'的居民已經認得你的選擇。這裡的客群偏好'+LWorld.demand(G,k)+'味，'+d.npc+'也會偶爾來店裡。</p><h3>後續地方委託</h3><p><b>'+v[0]+'</b>｜'+v[1]+'</p>'+(old&&Number.isInteger(old.w)&&[0,1].includes(old.r)?'<p class="note">上次：'+LWorld.vignette(k,old.w)[2+old.r]+'</p>':'');
  if(t.co){const c=t.co,n=c.r===0?4:6;body+='<p>'+(c.r===0?'補充採集點：附近探索 4 次':'招待街坊：賣出 6 道'+d.fl+'或'+d.alt+'味料理')+'</p><p>'+c.p+' / '+n+'</p>'+bar(c.p,n,'mp')+'<div class="acts">'+btn('交付後續委託',R(()=>{if(local){const q=LWorld.claim(G,k);if(q){KJ.state(G).seals=Math.min(1000,KJ.state(G).seals+1);say(LWorld.vignette(k,q.w)[2+q.r]+' 已收下 '+q.n+' 份食材及旅印。','loot')}}}),{c:'gold',dis:!local||c.p<n})+btn('換另一種方式（重設進度）',R(()=>{if(local)LWorld.changeCommission(G,k)}),{c:'ghost',dis:!local})+'</div>'}
  else if(!Number.isInteger(t.last)||t.last<LWorld.week())body+='<div class="acts">'+btn('補充採集點',R(()=>{if(local)LWorld.commission(G,k,0)}),{s:'探索 4 次',dis:!local})+btn('招待街坊',R(()=>{if(local)LWorld.commission(G,k,1)}),{s:'賣 6 道地方口味料理',dis:!local})+'</div><p class="sm">每週可接受一件，未完成永不過期。</p>';
  else body+='<p>這週已完成，之後還可以自由探索或經營。</p>';
  body+='</div>'
 }
 return '<section class="top"><h1>'+d.name+'・地方手札</h1><p>'+d.npc+'｜'+i+' / 3 段完成</p>'+msgs()+body+lwRecipeUI(k,E)+(t.done.length?'<h2>留在這裡的記憶</h2>'+history:'')+'<div class="acts">'+btn('查看八座城鎮',()=>{LW_TAB='';render();scrollTo(0,0)},{c:'ghost'})+btn('打開王國地圖',lwGoTown,{c:'ghost'})+btn('返回',go('now'),{c:'ghost'})+'</div></section>'
}
function lwReport(E){
 const r=E.lwReports?.[0],p=E.lwReports?.[1];if(!r||!Number.isFinite(r.gain))return '';
 const dish=(r.dishes||[]).map(a=>'<div class="lw-row"><span>'+esc(a.name)+' ×'+a.n+'</span><b>'+fmt(a.z-a.cost)+'</b></div>').join('');
 const guests=(r.guests||[]).map(([n,q])=>'<div class="lw-row"><span>'+esc(n)+' ×'+q.n+'</span><b>'+(q.star/q.n).toFixed(1)+' 星</b></div>').join('');
 const change=p?'・較前班 '+(r.gain-p.gain>=0?'+':'')+fmt(r.gain-p.gain):'';
 const tips=r.gain<0?'本班估算毛利為負，先檢查售價與食材成本。':r.miss?.seat>r.miss?.menu&&r.miss.seat>=2?'較多客人因為沒有座位離開，先調整桌位與服務速度，再考慮廣告。':r.miss?.menu>=2?'不少客人找不到想買的東西，檢查缺貨、口味與定價。':'維持表現好的料理，下次只改一件事，看看差異。';
 return '<details class="lw-card"><summary><b>經營分析・最近 '+E.lwReports.length+' 班</b></summary><p>'+tips+'</p><div class="lw-grid3"><div><small>估算貢獻</small><strong>'+fmt(r.gain)+'</strong></div><div><small>食材／商品成本</small><strong>'+fmt(r.cost)+'</strong></div><div><small>薪資</small><strong>'+fmt(r.wage)+'</strong></div></div><p class="sm">收款 '+fmt(r.gross)+change+'。估算依基準食材價，不含裝修、廣告、房租等，非全成本利潤；與現金流水不同。</p><h3>菜品／商品貢獻（未扣薪）</h3>'+dish+'<h3>成交客群・平均評價</h3>'+guests+'<p class="sm">入門時無位 '+(r.miss?.seat||0)+' 次・有位但未點到 '+(r.miss?.menu||0)+' 次；其他離席另見營業回顧。</p></details>'
}
function lwMenuMargin(d){const cost=lwCost(d),z=d.p-cost;return '<p class="sm">售價 − 基準食材 '+fmt(cost)+'＝每份估算貢獻 <b>'+fmt(z)+'</b>（未扣薪資），'+(z<0?'注意虧損。':Math.round(z/Math.max(d.p,1)*100)+'% 售價。')+'</p>'}
function lwManager(E){
 const k=eTown(E),d=LWorld.towns[k],theme=LWorld.theme(E),pref=d?LWorld.demand(G,k):null;
 const top=E.menu.filter(x=>x.on).map(x=>({d:x,fl:dJ(x).top[0]})),match=top.filter(x=>x.fl===(theme==='tea'?'甜':d?.fl||TFL[k])).length;
 return '<div class="lw-card"><h2>經營策略</h2><p><b>目前：'+LWorld.themes[theme][0]+'</b></p><p>門店：'+(TOWN[k]?.n||'')+'｜當地偏好 '+(TFL[k]||'多元')+(pref?'・故事帶來 '+pref+' 味客人':'')+'。</p><p class="sm">目前菜單 '+top.length+' 道，符合'+(theme==='tea'?'甜點':'地方')+'口味 '+match+' 道。客人仍會考慮售價、庫存和座位。</p><details><summary>調整店鋪定位（不收費）</summary><div class="acts two">'+Object.entries(LWorld.themes).map(([id,a])=>btn(a[0],R(()=>{eatTick();E.lwTheme=id}),{s:id===theme?'目前採用':a[1],c:id===theme?'gold':'',dis:id===theme})).join('')+'</div><p class="sm">定位提高對應客群的比例，不直接增加收入；廣告效果仍獨立生效，分店可採不同定位。</p></details>'+(d?'<div class="acts">'+btn('地方故事：'+d.name,()=>lwOpen(k),{s:'解鎖食譜、熟客與供應來源'})+'</div>':'')+'</div>'+lwReport(E)
}
function lwBranch(E){return '<details class="lw-card"><summary><b>各店策略及最近表現</b></summary>'+eAlls().map(b=>{const k=eTown(b),r=b.lwReports?.[0],th=LWorld.themes[LWorld.theme(b)];return '<div class="lw-row"><div><b>'+esc(b.nm)+'・'+(TOWN[k]?.n||'')+'</b><small>'+th[0]+'｜'+(TFL[k]||'多元')+'味｜'+(r?'最近 '+r.n+' 人・估算 '+fmt(r.gain):'尚無手動營業紀錄')+'</small></div><span>錢箱 '+fmt(b.box)+'</span></div>'}).join('')+'<p class="sm">分店各自定位與帳目。調整定位前先查看當地菜單及客群，不需全王國同一種店。</p></details>'}
function lwAdHint(E){const r=E.lwReports?.[0];return '<div class="lw-card"><b>廣告建議</b><p>'+(!r?'先手動開一班，確認菜單、座位及定價都有效，再投入廣告。':r.miss?.seat>=2?'上一班有 '+r.miss.seat+' 次因為無位而失去交易。擴位、訓練員工比加廣告值得優先做。':r.gain<=0?'上一班估算貢獻不足，先調價與調整採購。':'上一班估算貢獻為正。可以測試一項廣告，並比較下班的客群與成交。')+'</p></div>'}
function lwTrainHint(k){return '<small class="sm">實務訓練 '+(LWorld.state(G).training[k]||0)+'/3 班；滿 3 班下次升級學費折 15%（扣除後重新累積）。</small>'}
