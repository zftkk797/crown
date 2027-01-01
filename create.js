/* ================= 創角：四個步驟 =================
   0 開頭　1 種族　2 長相和名字　3 出身。由 site-config.js 載入，蓋掉 index.html 的 vNew，遊戲資料和存檔格式都不變。
   種族立繪放在 i/p-種族代號.webp（720×1080，透明背景），加了圖就在 ART 補一行：[臉的左右位置 0～1, 往上移幾成]。
   沒有圖的種族用遊戲裡的小人頂著。 */
(()=>{
const ART={salt:[.575,0],horn:[.545,0],fin:[.48,0],moss:[.585,0],ember:[.475,0],tail:[.475,0],dwarf:[.51,0],undead:[.47,0],demon:[.48,0],vamp:[.485,0]};
/* 六種長相的臉，左右位置 0～1。圖是 i/p-種族-長相.webp，長相 0～2 男、3～5 女 */
const LX={salt:[0.478,0.477,0.46,0.487,0.487,0.479],horn:[0.491,0.497,0.519,0.467,0.492,0.55],fin:[0.492,0.504,0.488,0.503,0.498,0.479],moss:[0.522,0.479,0.49,0.501,0.485,0.536],ember:[0.482,0.451,0.479,0.426,0.451,0.483],tail:[0.548,0.623,0.547,0.521,0.503,0.518],dwarf:[0.471,0.468,0.422,0.425,0.447,0.425],undead:[0.474,0.486,0.441,0.492,0.483,0.486],demon:[0.478,0.505,0.47,0.5,0.505,0.505],vamp:[0.486,0.485,0.497,0.475,0.523,0.477]};
const BG={salt:'plain',horn:'mount',fin:'cloudsea',moss:'cave',ember:'volcano',tail:'forest',dwarf:'forge',undead:'tomb',demon:'snow',vamp:'castle'};
const css=document.createElement('style');css.textContent=`
.cz{position:relative;height:min(62vh,540px);min-height:400px;overflow:hidden;touch-action:pan-y}.cz>.scene{position:absolute;inset:0;width:100%;height:100%}
.cz:after{content:"";position:absolute;inset:auto 0 0;height:46%;background:linear-gradient(transparent,#0b1428e0);pointer-events:none}
.cz .pt{position:absolute;top:14px;height:168%;aspect-ratio:2/3;left:50%;filter:drop-shadow(0 6px 10px #0006);animation:czi .35s ease-out}@keyframes czi{from{opacity:0;translate:26px 0}}
.cz .px{position:absolute;left:50%;top:70px;translate:-50% 0;animation:czi .35s ease-out}.cz .px svg.hero2{width:230px;height:329px}
.cz .tx{position:absolute;left:18px;right:18px;bottom:32px;z-index:2;color:#fff;text-shadow:0 1px 4px #000c}.cz .tx h1{font-size:32px;margin:0}.cz .tx p{margin:2px 0 0;font-size:15px;line-height:1.5}
.cz .ar{position:absolute;z-index:3;top:42%;width:46px;height:56px;border:0;border-radius:14px;background:#0b142880;color:#fff;font-size:24px;font-weight:900}.cz .ar .bl{display:block;text-align:center}.cz .ar.l{left:8px}.cz .ar.r{right:8px}
.czr{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 10px;scrollbar-width:none}.czr button{flex:0 0 64px;padding:3px 2px 5px;border:2px solid var(--line);border-radius:12px;background:var(--pan2);font-size:13px;font-weight:700}.czr button.on{border-color:var(--yel);box-shadow:0 0 0 2px var(--yel)}.czr svg.hero2,.czr img{width:54px;height:54px;border-radius:8px;display:block;margin:0 auto;object-fit:cover}.czr .fc{display:block;width:56px;height:56px;margin:0 auto;border-radius:8px;background:light-dark(#d7e6f7,#33456b) url(i/p-face.webp) 0 0/560px 56px}.czr .bl{display:block;line-height:1.3;white-space:nowrap}
.czs{display:flex;gap:6px;margin:0 0 12px}.czs i{flex:1;height:5px;border-radius:3px;background:var(--line)}.czs i.on{background:var(--blue)}
.czt{height:min(66vh,580px)}.czt .pt{top:128px;height:128%}.czt .nmt{position:absolute;z-index:3;top:34px;left:0;right:0;text-align:center;color:#fff;font-size:46px;font-weight:900;letter-spacing:.08em;text-shadow:0 3px 0 #1d4aa8,0 6px 16px #0008}
.czl{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.czl button{border:2px solid var(--line);border-radius:14px;background:var(--pan2);padding:8px 0 4px}.czl button.on{border-color:var(--yel);box-shadow:0 0 0 2px var(--yel)}.czl svg.hero2{width:92px;height:132px;display:block;margin:0 auto}.czl .bl{display:block;text-align:center}
.cz6{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:0 0 12px}.cz6 button{padding:2px;border:2px solid var(--line);border-radius:12px;background:var(--pan2);min-width:0}.cz6 button.on{border-color:var(--yel);box-shadow:0 0 0 2px var(--yel)}.cz6 .bl{display:block;height:72px;overflow:hidden;border-radius:8px;position:relative}.cz6 img{position:absolute;top:0;left:50%;height:172px;width:auto;max-width:none}.cz .sm2{position:absolute;right:10px;bottom:34px;z-index:3;text-align:center;color:#fff;font-size:12px;font-weight:700;text-shadow:0 1px 3px #000}.cz .sm2 svg.hero2{width:70px;height:100px;display:block;margin:0 auto}
.czc{display:block;width:100%;text-align:left;border:2px solid var(--line);border-radius:14px;background:var(--pan2);padding:12px 14px;margin:0 0 10px;color:inherit}.czc.on{border-color:var(--yel);box-shadow:0 0 0 2px var(--yel)}.czc b{font-size:18px}.czc .bl{display:block}.czc small{display:block;line-height:1.55}.czc .bl>small{margin-top:4px}
/* 選種族／長相時明確展示正式全身圖。 */
.cz:not(.czt)>.pt{top:6px;height:calc(100% - 42px)}.cz:not(.czt):after{height:34%}
/* 手機封面三位主角的臉都保留在畫面內，桌面版仍沿用原本的三人構圖。 */
@media(max-width:480px){
 .czt .pt{height:92%;top:130px!important}
 .czt .pt:nth-of-type(1){translate:calc(-54.5% - 82px) 0!important;top:94px!important}
 .czt .pt:nth-of-type(2){translate:calc(-48% + 82px) 0!important;top:115px!important}
 .czt .pt:nth-of-type(3){translate:-57.5% 0!important;top:166px!important}
}
`;document.head.append(css);
const pic=(r,x=0)=>{const a=ART[r];return `<img class="pt" alt="" src="i/p-${r}.webp" style="translate:calc(${-a[0]*100}% + ${x}px) ${-a[1]*100}%">`};
const keep=()=>{const e=$('nn');if(e)NW.n=e.value};
const step=n=>()=>{keep();NW.s=n;NW.pk=null;BK.m='';render();scrollTo(0,0)};
const bar=n=>`<div class="czs" role="img" aria-label="第 ${n} 步，共 3 步">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}"></i>`).join('')}</div>`;
const show=()=>{const e=document.querySelector('.czr .on');if(e)e.parentNode.scrollLeft=e.offsetLeft-e.parentNode.offsetLeft-e.parentNode.clientWidth/2+32};
const race=d=>()=>{const i=RK.indexOf(rcNow());NW.r=RK[(i+d+RK.length)%RK.length];NW.pk=null;render()};
const S=[
()=>`<div class="cz czt">${scene('plain')}<div class="nmt">噹噹王國</div>${pic('horn',-118).replace('style="','style="top:92px;')}${pic('fin',112).replace('style="','style="top:112px;')}${pic('salt').replace('style="','style="top:168px;')}</div><main><section class="new"><p class="lead">魔王的封印正在減弱，魔物又出現了。各地的公會都在找冒險者，你也來登記名字。</p><div class="acts">${btn('建立我的角色',()=>{NW.shop=0;step(1)()},{c:'pri big'})}${btn('隨機一個，馬上開始',()=>{NW.shop=0;const l=Math.floor(R01()*LB);begin(fromAny(l),pick(NAMES),l)})}${btn('我想先開店',()=>{NW.shop=1;step(1)()},{c:'ghost',s:'選好角色就拿到店鋪鑰匙，之後隨時可以去冒險'})}</div><details ${BK.m||W.msg?'open':''}><summary>已經有角色了</summary>${W.want?wLoginBox():''}<p class="sm">把備份碼貼上來，就能接著玩。備份碼在「圖鑑」的「說明」裡做。</p>${vBkIn()}</details></section></main>`,
()=>{const r=rcNow(),R=RC[r];return `<div class="cz" id="czs">${scene(BG[r])}${ART[r]?pic(r):`<div class="px">${hero('nv',mkLook(r,NW.l))}</div>`}${btn('‹',race(-1),{c:'ar l',al:'上一個種族'})}${btn('›',race(1),{c:'ar r',al:'下一個種族'})}<div class="tx"><h1>${R.n}</h1><p>${R.d}</p></div></div><main><section class="new">${bar(1)}<div class="czr">${RK.map(k=>btn(`<i class="fc" style="background-position:${-RK.indexOf(k)*56}px 0"></i><span>${RC[k].n}</span>`,()=>{NW.r=k;render()},{c:k===r?'on':'',al:RC[k].n})).join('')}</div><p><b>${R.t}。</b><br><span class="sm">${R.ck.map(k=>STN[k]).join('、')}檢定 +2</span></p><div class="acts two">${btn('上一步',step(0),{c:'ghost'})}${btn(`選${R.n}`,step(2),{c:'pri'})}</div></section></main>`},
()=>{const r=rcNow(),l=NW.l||0;return `<div class="cz">${scene(BG[r])}<img class="pt" alt="" src="i/p-${r}-${l}.webp" style="translate:${-LX[r][l]*100}% 0"><div class="sm2">${hero('nv',mkLook(r,l))}<span>遊戲裡的小人</span></div></div><main><section class="new">${bar(2)}<h2>你長什麼樣子？</h2><div class="cz6">${[0,1,2,3,4,5].map(n=>btn(`<img alt="" src="i/p-${r}-${n}.webp" style="translate:${-LX[r][n]*100}% 0">`,()=>{keep();NW.l=n;render()},{c:l===n?'on':'',al:`${n<3?'男生':'女生'}，長相 ${n%3+1}`})).join('')}</div><div class="nm"><label for="nn">名字</label><input id="nn" maxlength="10" value="${esc(NW.n)}" placeholder="不填就隨便取一個"></div><div class="acts two">${btn('上一步',step(1),{c:'ghost'})}${btn('下一步',step(3),{c:'pri'})}</div></section></main>`},
()=>{const r=rcNow();if(!NW.fr)drawFrom();if(!NW.c3||NW.c3.r!==r){const k=pick(fromRc(r));NW.c3={r,L:[[k,Math.floor(R01()*FROM[k].op.length)],...NW.fr.slice(0,2)]}}
 const L=NW.all?[...fromRc(r),...fromCom()].map(k=>NW.c3.L.find(x=>x[0]===k)||[k,0]):NW.c3.L,go=NW.pk&&L.find(x=>x[0]===NW.pk);
 return `<main><section class="top">${bar(3)}<h1>你以前是做什麼的？</h1><p class="sm">會決定你從哪裡開始、帶著什麼。職業之後再選。</p>${window.MYO?MYO.card():''}${L.map(([k,i])=>{const f=FROM[k],O=f.op[i];return btn(`<b>${f.n}</b>${f.rc?`　<span class="sm">只有${RC[r].n}能選</span>`:''}`,()=>{NW.pk=NW.pk===k?null:k;const y=scrollY;render();scrollTo(0,y)},{c:'czc '+(NW.pk===k?'on':''),s:`從${place(O.at).n}開始・${Object.entries(f.st).map(([a,v])=>`${STN[a]} +${v}`).join('、')}・${f.z} 金幣${NW.pk===k?`<br>擅長：${f.ck.map(k=>STN[k]).join('、')}檢定 +2・本事：${fxT(f.fx)}<br>${f.d}<br><i class="opd">${O.d}</i>`:''}`})}).join('')}<div class="acts two">${btn('換一批',()=>{NW.all=0;NW.pk=null;NW.c3=null;drawFrom();render()})}${btn(NW.all?'只看三個':'看全部',()=>{NW.all=NW.all?0:1;NW.pk=null;render()})}</div><div class="acts two">${btn('上一步',step(2),{c:'ghost'})}${btn(go?(NW.shop?'拿鑰匙，去開店':'開始冒險'):'先選一個',()=>begin(go[0],esc2(NW.n),null,go[1]),{c:'pri',dis:!go})}</div></section></main>`},
/* 自己寫出身，ai-origin.js 有載入才會到這一頁 */
()=>window.MYO?MYO.page(step(3),bar(3)):S[3]()];
vNew=function(){if(NW.s===1)setTimeout(show);return (S[NW.s]||S[0])()};
/* 左右滑換種族 */
let x0=null,y0=0;document.addEventListener('touchstart',e=>{const t=e.target.closest&&e.target.closest('#czs');x0=t?e.touches[0].clientX:null;y0=t?e.touches[0].clientY:0},{passive:true});
document.addEventListener('touchend',e=>{if(x0==null)return;const d=e.changedTouches[0].clientX-x0,v=Math.abs(e.changedTouches[0].clientY-y0);x0=null;if(Math.abs(d)>50&&Math.abs(d)>v*1.5)race(d<0?1:-1)()},{passive:true});
if(!G||!G.h)render();
})();
