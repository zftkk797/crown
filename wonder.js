/* ================= 路上的事 =================
   由 site-config.js 載入，文字在 wonder-text.js（先載）。讓世界自己動起來：
   1 城裡有人在走路，會說話；天黑、下雨、起霧看得出來
   2 走路、打怪、探索、坐下的時候，會遇到事情。不用去找，也可以不理
   3 有些事隔一陣子會有下文，選過的會被記得
   存檔只多一格 G.wz，舊存檔自動補上；數值都用原本探索的量，不改平衡。
   G.wz：n 走了幾步　l 上次遇到事情是第幾步　f 記號:[第幾步,哪一天]　s 看過的　k 收著的小東西　c 現在眼前的事　nk 今晚跟夜市換過的 */
(()=>{
const X=window.WZT;if(!X)return;
const EVS=X.ev,BY={};for(const e of EVS){if(BY[e.id])throw Error('dup '+e.id);BY[e.id]=e}
const ob=x=>x&&typeof x==='object'&&!Array.isArray(x);
let RES=null;/* 剛剛發生的結果，只在畫面上 */
function S(){let w=G.wz;if(!ob(w)||!(w.n>=0)||!ob(w.f)||!ob(w.s)||!Array.isArray(w.k))w=G.wz={n:0,l:0,f:{},s:{},k:[],c:null};if(w.c&&(!ob(w.c)||!BY[w.c.id]))w.c=null;if(w.rv&&!has(MON,w.rv))delete w.rv;if(w.v&&!ob(w.v))delete w.v;if(!ob(w.nk))w.nk={};if(w.d!==today()){w.d=today();w.dn=0;w.nk={};w.hm=0}return w}
const has_=k=>!!S().f[k],flag=k=>{const w=S();if(!w.f[k])w.f[k]=[Math.floor(w.n),today()]};
const birds=()=>Object.keys(S().f).filter(k=>/^b\d+$/.test(k)).length;
const top=()=>{const K=H().kills;return Object.keys(K).filter(k=>MON[k]&&!isBoss(k)).sort((a,b)=>K[b]-K[a])[0]||'slime'};
const avOf=at=>MAP[at]?Math.min(MAP[at].av,H().bl+12):H().bl;
/* 條件：記號、!記號、記號+8（過了八步）、記號@1（隔天）、晚白晴陰雨霧、lv>10、r:種族、i:道具、鳥>3、殺>20 */
function ok1(c,at){const h=H(),w=S();
 if(c==='晚')return isNight();if(c==='白')return !isNight();if('晴陰雨霧'.includes(c))return wthr(at)===c;
 let m;if(m=/^lv([<>])(\d+)$/.exec(c))return m[1]==='>'?h.bl>+m[2]:h.bl<+m[2];if(m=/^鳥>(\d+)$/.exec(c))return birds()>+m[1];if(m=/^殺>(\d+)$/.exec(c))return (h.kills[top()]||0)>+m[1];
 if(m=/^r:(.+)$/.exec(c))return m[1].split(',').includes(rcOf(h.look));if(m=/^i:(.+)$/.exec(c))return cnt(m[1])>0;if(m=/^k:(.+)$/.exec(c))return w.k.includes(m[1]);
 if(c[0]==='!')return !w.f[c.slice(1)];if(m=/^(\w+)\+(\d+)$/.exec(c)){const f=w.f[m[1]];return !!f&&w.n-f[0]>=+m[2]}if(m=/^(\w+)@1$/.exec(c)){const f=w.f[m[1]];return !!f&&f[1]!==today()}
 return !!w.f[c]}
const okC=(c,at)=>!c||c.split(' ').every(x=>ok1(x,at));
const okA=(a,at)=>{const p=place(at),L=a.split(' ');return L.some(x=>x==='any'||x===at||x===p.bio||(TOWN[at]?x==='town':x==='field'||(X.grp[x]||[]).includes(p.bio)))};
const can=(e,at)=>!S().s[e.id]&&okA(e.a,at)&&okC(e.c,at);
const busy_=()=>!G||!G.h||PT.role==='guest'||G.dg||G.idle||opRisk(H());
function pin(e){const w=S();if(e.w==='rv'&&!has(MON,w.rv))w.rv=top();w.c={id:e.id,at:G.at};w.l=w.n;w.dn=(w.dn||0)+1;RES=null;if(AUTO)toast('旁邊好像有什麼事。停下來可以看看。')}
/* 走一步：看看會不會遇到事 */
function step(kind,q=1){if(busy_()||!place(G.at))return;const w=S(),at=G.at;w.n+=q;if(w.c&&w.c.at!==at)w.c=null;if(kind==='go'){w.v=w.v||{};w.v[at]=(w.v[at]||0)+1}if(w.c)return;
 const L=EVS.filter(e=>can(e,at));
 /* 祕密：做對了事，馬上遇到 */
 const s=L.find(e=>e.on&&(e.on===kind||kind==='go'&&/^go\d/.test(e.on)&&(w.v[at]||0)>=+e.on.slice(2)));if(s){pin(s);return}
 const gap=w.n-w.l,dn=w.dn||0,N=L.filter(e=>!e.on),arc=N.filter(e=>e.arc),one=N.filter(e=>!e.arc);
 if(w.n>=2&&!w.f.first){flag('first');const e=arc.find(e=>e.first)||pick(arc.length?arc:one);if(e)pin(e);return}
 if(arc.length&&gap>=(dn<8?3:5)&&R01()<.5){const M=arc.filter(e=>!e.first);pin(pick(M.length?M:arc));return}
 if(gap>=(dn<5?4:dn<12?6:10)&&R01()<.4&&(one.length||arc.length))pin(pick(one.length?one:arc))}
/* 得到什麼：x 經驗 z 錢（z-30 是付錢）i 道具 k 小東西 + 記號 hp 體力全滿 hot 回血 md 銅牌 d 受傷 */
function give(s){const h=H(),av=avOf(G.at),o=[];for(const t of (s||'').split(' ').filter(Boolean)){const v=t.slice(1);
 if(t==='hp'){const c=calc(h);h.hp=c.mhp;h.mp=c.msp;o.push('體力恢復了')}else if(t==='hot'){G.hot=Date.now()+18e5;o.push('半小時內，每回合都會回復一些生命')}else if(t==='md'){h.medal+=2;o.push('銅牌 2 枚')}
 else if(t[0]==='+')flag(v);else if(t[0]==='-')delete S().f[v];else if(t[0]==='k'){const k=t.slice(2);if(!S().k.includes(k)){S().k.push(k);o.push(`收進口袋：${X.keep[k][0]}`)}}
 else if(t[0]==='i'){const[k,n]=t.slice(2).split('*');it(k,+n||1);o.push(k+(+n>1?` ×${n}`:''))}else if(t[0]==='x')gainXP(xpk(av)*(+v||4),null,'路上的事');
 else if(t[0]==='z'){const z=v[0]==='-'||v[0]==='='?+v.replace('=',''):Math.round((10+av*3)*(+v||2));h.z=Math.max(0,h.z+z);o.push(z<0?`付了 ${fmt(-z)} 金幣`:`${fmt(z)} 金幣`)}
 else if(t[0]==='d'){const n=Math.round(calc(h).mhp*(+v)/100);h.hp=Math.max(1,h.hp-n);o.push(`生命 -${n}`)}}if(o.length)say(o.join('、'),'loot')}
const fill=t=>{const h=H(),f=typeof t==='function'?t(has_):t;return f.replace(/\{n\}/g,esc(h.n)).replace(/\{m\}/g,MON[S().rv||top()].n).replace(/\{r\}/g,RC[rcOf(h.look)].n).replace(/\{j\}/g,JOB[h.job].n)};
const fin=(e,t,g,dice)=>{const w=S();if(typeof g==='function')g=g(has_);MSG=[];give(g);if(!(g||'').split(' ').includes('~'))w.s[e.id]=1;RES={id:e.id,at:G.at,t:fill(t),dice,m:MSG.slice()};MSG=[];w.c=null;save()};
function choose(e,o){const [,st,ad,ok,g,bad,bg]=o;AUTO=0;
 if(st==='f'){const lv=clamp(MAP[G.at]?Math.max(MAP[G.at].av,H().bl-2)+ad:H().bl+ad,1,110),w=S(),id=o[7]==='rv'?(w.rv=w.rv||top()):o[7],ks=[].concat(id).map(i=>SCM(i,Math.min(lv,H().bl+4)));
  startF(ks,{map:MAP[G.at]?G.at:undefined,bio:place(G.at).bio,noflee:1,cb:(r,D)=>{const h=H();MSG=[];if(r==='win'){tellReward(reward(D,{map:MAP[G.at]?G.at:undefined}));const m=MSG.slice();fin(e,ok,g);RES.m=[...m,...RES.m]}else{h.hp=Math.max(1,Math.round(calc(h).mhp*.5));fin(e,bad,bg)}V='now';SUB='';save()}});
  if(F&&o[8]){F.ms.forEach((m,i)=>{if([].concat(o[8])[i])m.n=[].concat(o[8])[i]});F.show=[...F.log,[`${F.ms.map(m=>m.n).join('、')}擺好了姿勢。`,'st']];render()}return}
 if(st){const M=avOf(G.at),r=check(st,9+Math.floor(M/6)+ad);fin(e,r.ok?ok:bad,r.ok?g:bg,r.txt)}else fin(e,ok,g);render()}
const pic=w=>!w?'':Array.isArray(w)?hero(w[0],mkLook(w[1],w[2]),'',0,w[3]||''):sprite(w==='rv'?S().rv||top():w,w==='dog'?'wzw':'');
function card(){if(busy_()||F)return '';const w=S();if(RES&&RES.at!==G.at)RES=null;
 if(RES){const e=BY[RES.id];return `<div class="wz"><div class="wzp">${pic(e.w)}</div><div class="wzt">${RES.dice?`<p class="sm">${RES.dice}</p>`:''}${syP(RES.t)}${RES.m.map(([t,c])=>`<p class="${c}">${t}</p>`).join('')}<div class="acts">${btn('繼續走',()=>{RES=null;render()},{c:'pri'})}</div></div></div>`}
 if(!w.c||w.c.at!==G.at||opOf(H())&&opOf(H()).at===G.at&&w.n<2)return '';const e=BY[w.c.id];if(!e)return '';
 return `<div class="wz"><div class="wzp">${pic(e.w)}</div><div class="wzt">${syP(fill(e.t))}<div class="acts">${e.o.map(o=>{const z=/(?:^| )z-(\d+)/.exec(typeof o[4]==='string'?o[4]:''),need=o[9]||'',miss=z&&H().z<+z[1]||need&&!cnt(need);const s=o[1]==='f'?'會打起來':o[1]?`${STN[o[1]]}檢定，難度 ${9+Math.floor(avOf(G.at)/6)+o[2]}`:z?`${z[1]} 金幣${miss?'，錢不夠':''}`:need?`用掉${need} ×1${miss?'，你沒有':''}`:'';return btn(fill(o[0]),()=>{if(need)it(need,-1);choose(e,o)},{dis:!!miss,s})}).join('')}${btn('不管它，繼續走',()=>{w.s[e.id]=e.arc||e.on?0:1;if(!w.s[e.id])delete w.s[e.id];w.c=null;w.l=w.n;save();render()},{c:'ghost'})}</div></div></div>`}
/* ---------- 天色和天氣 ---------- */
const IN_='sewer oldcity cave ruin castle mine tomb clock sea oldhall skyruin forge moon'.split(' ');
function sky(at){const p=place(at);if(!p||IN_.includes(p.bio))return '';const w=wthr(at),n=isNight(),hr=new Date().getHours(),dusk=hr===17||hr===18||hr===5;let s='';
 if(n&&hr!==18)s+='<i class="wzs wz-ni"></i>'+(w==='晴'?'<i class="wzs wz-st"></i>':'');else if(dusk)s+='<i class="wzs wz-du"></i>';if(w==='雨')s+=p.bio==='snow'?'<i class="wzs wz-sn"></i>':'<i class="wzs wz-ra"></i>';if(w==='霧')s+='<i class="wzs wz-fo"></i>';if(w==='陰')s+='<i class="wzs wz-cl"></i>';if(n&&TOWN[at])s+='<i class="wzs wz-la"></i>';return s}
/* ---------- 街上走路的人 ---------- */
const wk=()=>{const t=G.at,L=FOLK[t]||[];if(!L.length)return [];const r=seed('wk'+t+today()+Math.floor(new Date().getHours()/2)),I=[...L.keys()],o=[];const n=isNight()?2:3;while(o.length<n&&I.length)o.push(I.splice(Math.floor(r()*I.length),1)[0]);return o.map((i,k)=>({i,x:[40,60,80][k]+r()*8,d:9+r()*8,k}))};
/* 街上的人在說什麼：你做過的事、今天的天氣、這座城的事 */
function lines(at){const w=S(),t=TOWN[at],L=(X.town[at]||[]).slice();const W_=X.wx[wthr(at)]||[];L.push(...W_,...(isNight()?X.wx.晚:X.wx.白));const me=X.talk.filter(([c])=>{try{return typeof c==='function'?c(H(),G,has_):okC(c,at)}catch(e){return false}}).map(x=>x[1]);return {L,me,t}}
let bub=0,bi=0;
const lineOf=at=>{const {L,me}=lines(at);return fill(pick(me.length&&R01()<.45?me:L))};
function walkers(){const L=wk();return `<div class="wks">${L.map(o=>{const f=FOLK[G.at][o.i],lk=lookOf(G.at,f.n);A.push(()=>talk(G.at,o.i));return `<button class="wkr w${o.k}" data-a="${A.length-1}" style="left:${o.x}%;--d:${o.d}s" aria-label="${esc(f.n)}"><span>${hero(FJ[f.n.length%8],lk,'',0,'walk')}</span></button>`}).join('')}</div><p class="bbl" aria-live="off"></p>`}
const tickB=()=>{const b=document.querySelector('.bbl');if(!b||document.hidden)return;const L=document.querySelectorAll('.wkr');if(!L.length)return;const e=L[bi++%L.length],r=e.getBoundingClientRect(),h=e.closest('.hero').getBoundingClientRect();b.textContent=lineOf(G.at);const x=clamp(r.left+r.width/2-h.left,92,h.width-92);b.style.left=x+'px';b.classList.remove('on');void b.offsetWidth;b.classList.add('on')};
setInterval(tickB,6500);
/* ---------- 蓋在原本的畫面上 ---------- */
const sceneIn=(h,x)=>h.replace('</svg>',()=>'</svg>'+x);
const vt0=vTown;vTown=function(){const s=vt0();if(busy_())return s;const i=s.indexOf('<section>');if(i<0)return s;clearTimeout(bub);bub=setTimeout(tickB,900);
 const at=G.at,after=X.after.filter(a=>a[0]===at&&okC(a[1],at)).map(a=>`<p class="note">${fill(a[2])}</p>`).join('');
 /* 按鈕的編號照產生的順序，所以卡片在這裡才產生也沒關係 */
 const hd=sceneIn(s.slice(0,i),sky(at)).replace(/<\/div>$/,()=>walkers()+'</div>');return hd+'<section>'+card()+s.slice(i+9).replace('<h2>城裡</h2>',()=>after+'<h2>城裡</h2>')};
const vf0=vField;vField=function(){const s=vf0();if(busy_())return s;const i=s.indexOf('<section>');if(i<0)return s;const at=G.at,L=X.field.filter(f=>okA(f[0],at)&&okC(f[1],at)).map(f=>f[2]),r=seed('fl'+at+Math.floor(S().n/3)+today()),ln=L.length?`<p class="note">${fill(L[Math.floor(r()*L.length)])}</p>`:'';
 const hs=has_('home')&&at==='orchard'?`<div class="acts">${btn('沒有路名的小路',home,{c:'sy',s:'地圖上沒有畫'})}</div>`:'';
 const nm=isNight()&&has_('mk')&&(X.grp.wood.includes(MAP[at].bio))?`<div class="acts">${btn('草叢後面的燈光',market,{c:'sy',s:'今晚也開著'})}</div>`:'';
 return sceneIn(s.slice(0,i),sky(at))+'<section>'+card()+s.slice(i+9).replace('<p class="lead">',()=>ln+hs+nm+'<p class="lead">')};
const vg0=vFight;vFight=function(x){let s=vg0(x);const f=x||F;if(f&&MAP[f.map]&&!f.bio)s=sceneIn(s,sky(f.map));if(!x&&f&&f.end&&!f.cb&&G.wz&&G.wz.c&&G.wz.c.at===G.at)s=s.replace(/<\/section>$/,'<p class="note">旁邊好像有什麼事。</p></section>');return s};
/* 按了「馬上找下一群」以外的路，事情都還在原地 */
const ar0=arrive;arrive=function(k){const a=G.at,d=G.dg;ar0(k);if(d||!booted||G.at===a&&a!==k)return;const w=S();RES=null;if(w.c&&w.c.at!==G.at)w.c=null;step('go');save();render()};
const ef0=endF;endF=function(){const cb=F.cb,e=F.end,m=F.map;ef0();if(cb||!MAP[m])return;if(e==='lose'){const w=S();w.dead=(w.dead||0)+1;w.wake=1}else if(e==='win')step('win',AUTO?.3:1)};
const cf0=closeF;closeF=function(){cf0();const w=G&&G.h&&S();if(w&&w.wake&&TOWN[G.at]){w.wake=0;const e=EVS.find(e=>e.on==='wake'&&can(e,G.at));if(e)pin(e);save();render()}};
const ex0=explore;explore=function(){ex0();if(!F&&!PLAY){step('look');save();render()}else if(!F)S().n++};
const st0=sit;sit=function(q){st0(q);if(!q&&!F){step('sit');save();render()}};
/* 跟城裡的人說話：有時候會先提到你做過的事 */
const tk0=talk;talk=function(t,i){tk0(t,i);if(busy_())return;const {me}=lines(t),k='wt'+t+i;if(me.length&&!G.dl[k]&&R01()<.6){G.dl[k]=1;PLAY.a=fill(pick(me));render()}};
/* ---------- 圖鑑・見聞：記得的事、口袋裡的東西 ---------- */
const vb0=vBook;vBook=function(){const s=vb0();if(SUB!=='s'||!G.wz)return s;const w=S(),L=X.log.filter(l=>okC(l[0],G.at)).map(l=>`<div class="sybk on"><p>${fill(l[1])}</p></div>`).join(''),K=w.k.filter(k=>X.keep[k]).map(k=>`<div class="sybk on"><b>${X.keep[k][0]}</b><p>${fill(X.keep[k][1])}</p></div>`).join('');
 return s.replace(/<\/section>$/,()=>(L?`<h2>路上遇到的</h2>${L}`:'')+(K?`<h2>口袋裡的小東西</h2>${K}`:'')+'</section>')};
/* ---------- 沒有路名的小路 ---------- */
let HT='';
function home(){const w=S();MSG=[];PLAY={k:'wzh'};HT='';if(!w.f.home2){flag('home2');HT=X.house.first}save();render();scrollTo(0,0)}
const guests=()=>X.house.g.filter(g=>okC(g.c,'orchard'));
PLAYV.wzh=()=>{const w=S(),L=guests(),r=seed('hs'+today()),V_=L.filter(()=>r()<.8).slice(0,4),n=L.length;const hr=new Date().getHours();
 const sh=w.k.slice(-8).map(k=>X.keep[k]&&X.keep[k][0]).filter(Boolean);
 return `<div class="hero">${scene('garden')}${sky('orchard')}<div class="cap"><h1>沒有路名的地方</h1><p>${n?`桌上擺了 ${n+1} 個杯子`:'門沒有鎖'}</p></div><div class="mrow">${hero(H().job,lkX(H()))}${V_.map(g=>pic(g.w)).join('')}</div></div><section>${syP(HT?fill(HT):fill(hr<11?X.house.am:isNight()?X.house.pm:X.house.day))}${msgs()}
 ${V_.length?`<h2>今天在這裡的</h2><div class="acts two">${V_.map(g=>btn(fill(g.n),()=>{MSG=[];HT=pick(g.t);render();scrollTo(0,0)},{s:g.d})).join('')}</div>`:`<p>${X.house.none}</p>`}
 ${sh.length?`<h2>窗台上</h2><p>${sh.join('、')}。</p>`:''}
 <div class="acts">${n>=X.house.need&&!w.f.feast?btn('坐下來吃飯',()=>{MSG=[];flag('feast');give('x40 hp hot k:key md');const g=randGear(H().bl,6,1);if(g.q<3)g.q=3;delete g.unk;H().gear.push(g);say(`桌子底下有一個包好的東西：${gHTML(g)}`,'loot');HT=X.house.feast(L.map(g=>fill(g.n)));save();render();scrollTo(0,0)},{c:'gold',s:'大家都在等你'}):''}${btn('在窗邊躺一下',()=>{MSG=[];if(!w.hm){w.hm=1;give('hp hot')}else{const c=calc(H());H().hp=c.mhp;H().mp=c.msp}HT=pick(X.house.nap);save();render();scrollTo(0,0)},{s:'體力全滿'})}${btn('回到果園',()=>{PLAY=null;MSG=[];render();scrollTo(0,0)},{c:'ghost'})}</div></section>`};
/* ---------- 草叢後面的燈光 ---------- */
let MT='';
function market(){MSG=[];MT='';PLAY={k:'wzm'};render();scrollTo(0,0)}
function offers(){const w=S(),r=seed('mk'+today()),L=X.market.goods.slice(),o=[],K=X.market.keep.filter(k=>!w.k.includes(k[0])||w.nk['k:'+k[0]]);if(K.length)o.push([`k:${K[0][0]}`,X.keep[K[0][0]][0],K[0][1],K[0][2]]);while(o.length<4&&L.length)o.push(L.splice(Math.floor(r()*L.length),1)[0]);return o}
PLAYV.wzm=()=>{const w=S(),o=offers();return `<div class="hero">${scene(MAP[G.at]?MAP[G.at].bio:'forest')}${sky(G.at)}<div class="cap"><h1>草叢後面</h1><p>噓</p></div><div class="mrow">${['slime','mossball','shroom','tanuki'].map(k=>sprite(k)).join('')}</div></div><section>${syP(MT||X.market.t[Math.floor(seed('mt'+today())()*X.market.t.length)])}${msgs()}<div class="rows">${o.map(([g,n,c,q],i)=>row(n,`想換${c} ×${q}，你有 ${cnt(c)} 個`,btn(w.nk[g]?'換過了':'換',()=>{if(w.nk[g]||cnt(c)<q)return;MSG=[];it(c,-q);w.nk[g]=1;give(g);MT=pick(X.market.ok);save();render()},{dis:!!w.nk[g]||cnt(c)<q}))).join('')}</div><div class="acts">${btn('輕輕走開',()=>{PLAY=null;MSG=[];render();scrollTo(0,0)},{c:'ghost'})}</div></section>`};
const st=document.createElement('style');st.textContent=`.wz{display:flex;gap:10px;align-items:flex-start;border:2px solid var(--yel);border-radius:14px;background:light-dark(#fffaf0,#2c2a24);padding:12px;margin:0 0 14px;animation:wzi .35s ease-out}.wzp{flex:none;width:64px}.wzp:empty{display:none}.wzp svg{width:64px;height:82px;display:block}.wzp .mon:not(.hero2){height:64px}.wzw{filter:grayscale(1) brightness(1.12) contrast(.95)}.wzt{flex:1;min-width:0}.wzt .lead{font-size:16px}.wzt .acts{margin:8px 0 0}
.wzs{position:absolute;inset:0;pointer-events:none;overflow:hidden}.wz-ni{background:linear-gradient(#0a1440d9,#152358a6 60%,#1b2a5c8c);mix-blend-mode:multiply}.wz-st{background:radial-gradient(1.5px 1.5px at 12% 38%,#fff,#0000),radial-gradient(1.5px 1.5px at 31% 12%,#fff,#0000),radial-gradient(2px 2px at 48% 22%,#fff,#0000),radial-gradient(1.5px 1.5px at 66% 9%,#fff,#0000),radial-gradient(2px 2px at 83% 26%,#fff,#0000),radial-gradient(1.5px 1.5px at 93% 13%,#fff,#0000);opacity:.85}.wz-du{background:linear-gradient(#ff8a3d55,#ff5d7a33);mix-blend-mode:multiply}.wz-cl{background:#5b667a47}.wz-fo{background:linear-gradient(90deg,#fff6,#fffb,#fff6,#fffb,#fff6);background-size:200% 100%;animation:wzf 24s linear infinite}
.wz-ra{background:#2b3a5a47}.wz-ra:before{content:"";position:absolute;inset:-60% -30%;background:repeating-linear-gradient(90deg,#dcebff80 0 1px,#0000 1px 23px),repeating-linear-gradient(90deg,#0000 0 9px,#dcebff4d 9px 10px,#0000 10px 31px);-webkit-mask:repeating-linear-gradient(#000 0 26px,#0000 26px 60px);mask:repeating-linear-gradient(#000 0 26px,#0000 26px 60px);transform:rotate(12deg);animation:wzr .38s linear infinite}.wz-sn{background:radial-gradient(2.5px 2.5px at 20% 20%,#fff,#0000),radial-gradient(2.5px 2.5px at 60% 50%,#fff,#0000),radial-gradient(2px 2px at 85% 80%,#fff,#0000),radial-gradient(2px 2px at 40% 90%,#fff,#0000);background-size:90px 100px;animation:wzs 5s linear infinite}.wz-la{background:radial-gradient(38px 30px at 22% 74%,#ffc95e99,#0000),radial-gradient(38px 30px at 50% 78%,#ffc95e80,#0000),radial-gradient(38px 30px at 80% 74%,#ffc95e99,#0000);mix-blend-mode:screen}
.hero .cap{z-index:2}.hero .mrow{z-index:1}.wks{position:absolute;inset:0;pointer-events:none}.wkr{position:absolute;bottom:7px;width:52px;height:74px;margin-left:-26px;padding:0;border:0;background:none;pointer-events:auto;animation:wzw var(--d) ease-in-out infinite alternate}.wkr>span{display:block;animation:wzt calc(var(--d)*2) step-end infinite}.wkr svg{width:52px;height:74px;display:block}.wkr.w1{bottom:15px;scale:.92}
.bbl{position:absolute;bottom:92px;translate:-50% 0;max-width:176px;margin:0;padding:5px 9px;border-radius:11px;background:#fffffff2;color:#1d2a44;font-size:13px;line-height:1.4;opacity:0;pointer-events:none;z-index:3;width:max-content}.bbl.on{animation:wzb 5.6s ease both}
@keyframes wzi{from{opacity:0;translate:0 8px}}@keyframes wzf{to{background-position:-200% 0}}@keyframes wzr{from{transform:rotate(12deg)}to{transform:rotate(12deg) translateY(60px)}}@keyframes wzs{to{background-position:20px 100px}}@keyframes wzw{from{transform:translateX(-26px)}to{transform:translateX(26px)}}@keyframes wzt{0%{transform:scaleX(-1)}50%{transform:none}}@keyframes wzb{0%{opacity:0}8%,88%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.wz,.wz-fo,.wz-ra:before,.wz-sn,.wkr,.wkr>span{animation:none}}`;document.head.append(st);
window.WZ={S,step,EVS,BY,can,okC,okA,pin,choose,give,flag,birds,guests,home,market,lines,get res(){return RES}};
if(G&&G.h)render();
})();
