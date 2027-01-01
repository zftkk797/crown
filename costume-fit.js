/* 無購買、無存檔變更的試衣間。所有 120 套都可以試穿男女、十大種族、動作及配色。 */
let CFIT=null;
function cosFitOpen(i=1){
 if(!G?.h||F||G.dg||G.idle||SR||PT.role==='guest')return;
 const b=H().look%LB;CFIT={i:Math.max(1,Math.min(COS.length,i||1)),race:Math.floor(b/6),sex:b%6>=3?1:0,variant:b%3,pose:'',dye:0,weapon:false,hat:true,ret:{v:V,sub:SUB,play:PLAY}};
 V='now';SUB='';PLAY={k:'costumeFit'};MSG=[];render();scrollTo(0,0)
}
function cosFitBack(){if(!CFIT)return go('now')();const r=CFIT.ret;CFIT=null;V=r.v;SUB=r.sub;PLAY=r.play;MSG=[];render();scrollTo(0,0)}
function cosFitPanel(){
 const p=CFIT;if(!p)return '<section><p>試衣間已關閉。</p><div class="acts">'+btn('返回',go('now'))+'</div></section>';
 const c=COS[p.i-1],h=H(),w=p.weapon?lkP(lkOf(h)).w:0,b=p.race*6+p.sex*3+p.variant+LB*p.i,l=lkMk(b,{w,t:p.hat?0:LNO,s:0,k:0}),change=(k,v)=>()=>{p[k]=v;render()};
 const owned=(G.cos||[]).includes(p.i),rc=RK[p.race],col=cosR(p.i);
 const group=COSG.find(([_,ids])=>ids.includes(p.i)),ids=group?.[1]||[];
 return '<section class="top cf"><h1>王國試衣間</h1><p class="lead">所有 120 套皆可自由試穿。不消耗道具或金幣，也不更改角色的外觀、種族與能力。</p>'+
 '<div class="cf-stage">'+hero(h.job,{l,d:p.dye},'',0,p.pose)+'<div><h2>'+esc(c[0])+'</h2><small>第 '+p.i+' / '+COS.length+' 套｜'+COSRN[col]+'｜'+(owned?'已收藏':'尚未收藏')+'</small><p>'+esc(c[1])+'</p></div></div>'+
 '<h2>動作</h2><div class="acts two">'+[['','站立'],['walk','走路'],['atk','攻擊'],['down','倒地']].map(([v,n])=>btn(n,change('pose',v),{c:p.pose===v?'on':'',s:v==='atk'?'切換後播出一次':undefined})).join('')+'</div>'+
 '<div class="acts two">'+btn(p.weapon?'武器：顯示':'武器：隱藏',change('weapon',!p.weapon),{s:'試用目前裝備'})+btn(p.hat?'頭飾：顯示':'頭飾：隱藏',change('hat',!p.hat))+'</div>'+
 '<h2>外觀與配色</h2><div class="tabs">'+[0,1].map(v=>btn(v?'女版':'男版',change('sex',v),{c:p.sex===v?'on':''})).join('')+'</div><div class="tabs">'+[0,1,2].map(v=>btn('外觀 '+(v+1),change('variant',v),{c:p.variant===v?'on':''})).join('')+'</div>'+
 '<div class="acts two">'+RK.map((r,i)=>btn(RC[r].n,change('race',i),{c:p.race===i?'on':''})).join('')+'</div><div class="acts two">'+[0,1,2,3,4].map(v=>btn(v?DYE[dyL(p.i)[v-1]][0]:'原色',change('dye',v),{c:p.dye===v?'on':'',s:v?'試色，未購買':''})).join('')+'</div>'+
 '<h2>挑選另一套</h2><div class="tabs">'+COSG.map(([n,L])=>btn(n,()=>{p.i=L[0];p.dye=0;render()},{c:group&&group[0]===n?'on':''})).join('')+'</div><div class="acts two">'+btn('← 上一套',()=>{p.i=(p.i+COS.length-2)%COS.length+1;p.dye=0;render()})+btn('下一套 →',()=>{p.i=p.i%COS.length+1;p.dye=0;render()})+'</div>'+
 '<div class="cosg cf-grid">'+ids.map(i=>btn(hero(h.job,lkMk(p.race*6+p.sex*3+p.variant+LB*i,{w:0,t:0,s:0,k:0}),'',1)+'<span>'+esc(COS[i-1][0])+'</span>',()=>{p.i=i;p.dye=0;render()},{c:p.i===i?'on':'',al:COS[i-1][0]})).join('')+'</div><div class="acts">'+btn('返回原本的商店／衣櫃',cosFitBack,{c:'ghost'})+'</div></section>'
}
