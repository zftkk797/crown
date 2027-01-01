const assert=require('node:assert/strict'),W=require('../living.js');
for(const [k,d] of Object.entries(W.towns)){
 for(const route of [0,1]){
  let g={v:5,h:{n:'old-save'}},E={ing:{},menu:[]};assert.equal(g.lw,undefined);
  assert.equal(W.town(g,k).done.length,0);assert.equal(W.demand(g,k),null);
  for(let i=0;i<3;i++){
   assert(W.choose(g,k,route));assert.equal(W.choose(g,k,1-route),false);
   const key=W.kind(i,route,k),n=W.need(i,route,k);
   W.record(g,k,'not-a-goal',99);assert.equal(W.finish(g,k),null);
   if(key==='sale'){W.record(g,k,key,99,'wrong');assert.equal(W.town(g,k).a.p,0);}
   if(key==='talk'){W.record(g,k,key,1,null,'same');W.record(g,k,key,1,null,'same');assert.equal(W.town(g,k).a.p,1);W.record(g,k,key,1,null,'other');}
   else W.record(g,k,key,n,d.fl);
   const reward=W.finish(g,k);assert(reward);assert.equal(reward.i,i);assert.equal(W.finish(g,k),null);
   const t=W.town(g,k);assert.equal(t.done.length,i+1);
   g=JSON.parse(JSON.stringify(g));
  }
  const t=W.town(g,k);assert.equal(W.demand(g,k),route===0?d.fl:d.alt);
  assert(W.weight(g,k,E,['顧客',W.demand(g,k)])>1);
  E.lwTheme='tea';assert(W.weight(g,k,E,['顧客','甜'])>=2.2);
  assert.equal(W.transfer(g,k,E,0),0);assert.equal(W.transfer(g,k,E,2),2);assert.equal(E.ing[d.rare],2);
  const before=t.stock;t.forage=0;W.record(g,k,'ev',route===0?3:4);assert.equal(t.stock,before+1);
  assert(W.commission(g,k,route,100));assert(!W.commission(g,k,route,101));
  W.record(g,k,route===0?'ev':'sale',route===0?4:6,d.fl);assert(W.claim(g,k));assert(!W.claim(g,k));assert(!W.commission(g,k,route,100));assert(W.commission(g,k,route,101));assert(W.changeCommission(g,k));assert.equal(W.town(g,k).co.r,1-route);assert.equal(W.town(g,k).co.p,0);assert.equal(new Set([0,1,2].map(w=>W.vignette(k,w)[0])).size,3);
  assert.equal(W.visit(g,k,2),0);assert.equal(W.visit(g,k,4),1);
  assert.equal(g.v,5);assert.equal(g.h.n,'old-save');
 }
}
const g={};assert(!W.credit(g,'tim'));W.train(g,['tim','tim']);assert(!W.credit(g,'tim'));W.train(g,['tim']);W.train(g,['tim']);assert(W.credit(g,'tim'));W.useCredit(g,'tim');assert(!W.credit(g,'tim'));
assert.equal(W.town({lw:{v:1,t:{crown:{done:[0,1,1],stock:999,a:{i:8,r:9,p:999}}}}},'crown').stock,30);
console.log('PASS: 8 towns × 3 chapters × both paths (48 routes), distinct conversations, permanent choice effects, rare materials, commissions, old saves, staff training.');
