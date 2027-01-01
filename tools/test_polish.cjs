const assert=require('node:assert/strict');const KM=require('../polish.js'),KJ=require('../journey.js');
let g={h:{}};const s=KM.state(g);assert.deepEqual(s.tiers,[0,0,0,0]);
for(const [k,n] of Object.entries({kill:6,ev:2,cook:5,shift:1,walk:3,talk:2,game:2}))KM.record(g,k,n);
for(let i=0;i<4;i++){assert(KM.current(g,i).ready);assert(KM.claim(g,i));assert(!KM.claim(g,i));}
assert.deepEqual(KM.state(g).tiers,[1,1,1,1]);g=JSON.parse(JSON.stringify(g));assert.deepEqual(KM.state(g).tiers,[1,1,1,1]);
for(const key of KM.keys){KM.record(g,key,100);KM.record(g,key,-100);}
for(let i=0;i<4;i++){assert(KM.claim(g,i));assert(KM.claim(g,i));assert(!KM.claim(g,i))}
assert.equal(KM.state(g).tiers.reduce((a,b)=>a+b,0),12);
g.km={v:1,count:{walk:-4,talk:Infinity},tiers:[-1,100]};assert.deepEqual(KM.state(g).tiers,[0,3,0,0]);assert.equal(g.km.count.walk,0);assert.equal(g.km.count.talk,0);
console.log('PASS: four simultaneous career routes; 12 one-time awards, durable progress, malformed save and caps.');
