const assert=require('node:assert/strict');
const KJ=require('../journey.js');
const sim=(choice)=>{
  const g={h:{items:{},z:1000},unrelated:'preserve'},E={menu:[],ing:{},own:{}};
  assert.equal(KJ.state(g).done.length,0);
  assert.equal(KJ.finish(g),null);
  for (let c=0;c<4;c++){
    assert(KJ.choose(g,choice[c]));assert(!KJ.choose(g,1-choice[c]));
    const r=KJ.chapters[c].routes[choice[c]];
    KJ.record(g,'invalid',100);assert.equal(g.kj.active.p,0);
    KJ.record(g,r.key,r.need-1);assert.equal(KJ.finish(g),null);
    KJ.record(g,r.key,10);assert.equal(g.kj.active.p,r.need);
    assert.equal(KJ.finish(g),r);assert.equal(KJ.finish(g),null);
    Object.assign(g,JSON.parse(JSON.stringify(g)));
    assert.equal(KJ.state(g).done.length,c+1);
  }
  assert.equal(g.unrelated,'preserve');assert.deepEqual(g.kj.done,choice);
  const s=g.kj,before=s.salt,n=KJ.transfer(g,E,2,5);
  assert.equal(n,Math.min(before,2));assert.equal(s.salt,before-n);assert.equal(E.ing['藍沼晶鹽'],n);
  assert.equal(KJ.transfer(g,E,0,5),0);
  const seal=s.seals;assert(KJ.redeem(g,E,'lamp',2));assert.equal(s.seals,seal-2);assert.equal(E.own.lamp,1);
  assert(!KJ.redeem(g,E,'lamp',0));assert(!KJ.redeem(g,E,'not-real',1));
  for(let week=100;week<104;week++){
    const i=KJ.offers(week)[1],r=KJ.weekly[i];assert(KJ.accept(g,i,week));assert(!KJ.accept(g,i,week));
    KJ.record(g,r.key,r.need);assert(KJ.completeCommission(g));assert.equal(KJ.completeCommission(g),null);
    assert(!KJ.accept(g,i,week));
  }
  assert.equal(s.weeklyDone,4);
};
sim([0,0,0,0]);sim([1,1,1,1]);sim([1,0,1,0]);
const g={h:{}};assert(KJ.choose(g,0));KJ.record(g,'kill',1);assert(KJ.abandon(g));assert(KJ.choose(g,1));assert.equal(g.kj.active.p,0);assert.equal(KJ.drop(g,200),100);assert.equal(KJ.drop(g,3),0);
assert(KJ.isJourneyFish({m:'烤',L:['白魚','香草','藍沼晶鹽']}));
assert(!KJ.isJourneyFish({m:'煮',L:['白魚','香草','鹽']}));assert(!KJ.isJourneyFish({m:'烤',L:['白魚','香草','鹽','牛肉']}));
const old={h:{z:123},kj:{v:1,done:[20],salt:NaN,seals:-8,active:{c:1,r:90}}};
assert.deepEqual(KJ.state(old).done,[]);assert.equal(old.kj.salt,0);assert.equal(old.h.z,123);
console.log('PASS: all 4 chapters × both routes, reload, claim idempotence, alternatives, commissions, material caps, furniture redemption, recipe matching, malformed state.');
