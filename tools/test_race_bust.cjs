// Unit-level regression checks for the small preview renderer; run from repo root after applying patch.
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const s=fs.readFileSync('index.html','utf8');
const rk=s.match(/const RK=\[.*?\],LB=/)[0].split(',LB=')[0]+';';
const r=s.match(/const raceBust=.*?;\n/)[0];
const pre=s.match(/function preArt\(\)\{[^\n]+\}/)[0];
const ctx={IMG:'i/',px:(f,x,y,w,h)=>JSON.stringify({f,x,y,w,h}),hero:(...args)=>JSON.stringify(args),mkLook:(r,l)=>r+':'+l,preImg:x=>ctx.loaded.push(x),loaded:[],G:null,NW:{r:'salt'},heroPre:x=>ctx.heroPreCalled=x,ATL:{'h-salt-nv':{f:'h-salt-4'}}};
vm.createContext(ctx);vm.runInContext(rk+r+pre+';this.races=RK;this.bust=raceBust;this.pre=preArt;',ctx);
for(let j=0;j<ctx.races.length;j++)for(let i=0;i<6;i++){
  const r=ctx.races[j];const v=ctx.bust('nv',r,i);const o=JSON.parse(v.match(/\{[^}]+\}/)[0]);
  assert.deepStrictEqual(o,{f:'race-bust-v1',x:i*128,y:j*128,w:768,h:1280});assert(v.includes('viewBox="8 4 112 112"'));
  assert.equal(ctx.bust('sw',r,i),JSON.stringify(['sw',r+':'+i,'',1]));
}
ctx.pre();assert.deepEqual(ctx.loaded,['mob','race-bust-v1','h-salt-4']);
ctx.loaded=[];ctx.G={h:{name:'test'}};ctx.pre();assert.deepEqual(ctx.loaded,['mob']);assert.equal(ctx.heroPreCalled.name,'test');
assert(s.includes("raceBust(job,k,l)")&&s.includes("raceBust(job,r,i)"));
console.log('PASS: 60 novice preview cells; 60 non-novice fallbacks; new/saved preload paths; both selectors wired.');
