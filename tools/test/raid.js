// node raid.js 副本代號 難度(0 普通 3 同級) 種子 職業 [隊友數]
const http=require('http'),fs=require('fs'),{chromium}=require('playwright');const [,,ID,DF,SD,JB='kn',MT='3']=process.argv,R=process.env.R||'/home/user/zftkk797/crown';
(async()=>{const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html');fs.readFile(R+u,(e,d)=>{r.writeHead(e?404:200,{'content-type':u.endsWith('.js')?'text/javascript':u.endsWith('.webp')?'image/webp':u.endsWith('.svg')?'image/svg+xml':'text/html'});r.end(e?'':d)})});await new Promise(r=>srv.listen(0,r));
const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}}),E=[];p.on('pageerror',e=>E.push('ERR '+e.message+(e.stack||'').split('\n')[1]));p.on('response',r=>r.status()>=400&&E.push(r.status()+' '+r.url().split('/').pop()));await p.route(/^https?:\/\/(?!localhost)/,r=>r.abort());
await p.goto('http://localhost:'+srv.address().port);await p.waitForFunction('window.HERO3');await p.locator('button',{hasText:'隨機'}).first().click();await p.waitForTimeout(400);
const set=await p.evaluate(([ID,DF,SD,JB,MT])=>{const h=H(),lv=RAID[ID].lv+(DF?0:3);h.bl=lv;h.job=JB;h.look=(SD*7)%60;h.jl=Math.min(jobMax(JB),Math.max(1,lv-20));h.pt=0;for(let i=2;i<=lv;i++)h.pt+=ptsFor(i);h.sp=lv;autoSt();for(let g=0;g<400&&h.sp>0;g++){const L=chain(h).flatMap(j=>skList(j)).filter(k=>(h.sk[k]||0)<SK[k].mx&&reqOK(h,k));if(!L.length)break;const k=L[g%L.length];h.sk[k]=(h.sk[k]||0)+1;h.sp--}
 for(const s of [...new Set(Object.values(GEAR).map(g=>g.s))]){const L=Object.values(GEAR).filter(g=>g.s===s&&g.lv<=lv&&!canWear(h,{n:g.n})).sort((a,b)=>b.lv-a.lv);if(s==='w'&&JB==='gn')L.sort((a,b)=>(b.ty==='銃')-(a.ty==='銃')||b.lv-a.lv);if(L[0])h.eq[s]=mkGear(L[0].n,2)}
 h.items['大治療藥水']=20;h.items['大魔力藥水']=20;h.items['復活羽毛']=3;const c=calc(h);h.hp=c.mhp;h.mp=c.msp;G.at=RAID[ID].at.split(' ')[0];G.fast=1;if(+MT)G.mate={t:Date.now()+36e5*9,l:Object.keys(ADVI).slice(SD,SD+ +MT)};PLAY=null;V='now';SUB='raid';RDSEL=ID;render();return {lv,atk:Math.round(c.atk),hp:c.mhp,w:h.eq.w&&h.eq.w.n,sk:Object.keys(h.sk).length}},[ID,+DF,+SD,JB,MT]);
await p.screenshot({path:`/tmp/scr/rd_${ID}_0.png`});
const bt=async re=>p.evaluate(re=>{const b=[...document.querySelectorAll('section button')].find(b=>!b.disabled&&new RegExp(re).test(b.textContent));if(b)b.click();return !!b},re);
await bt(+DF===3?'^同級':'^普通');
const log=[],t0=Date.now();let boss=0,shot=0,won='',rounds=0,minhp=100,tries=0,stuck=0,last='';
while(Date.now()-t0<150000){const r=await p.evaluate(ID=>{
 const C=re=>{const b=[...document.querySelectorAll('section button')].find(b=>!b.disabled&&re.test(b.textContent));if(b){b.click();return b.textContent.trim().slice(0,16)}return ''};
 if(/undefined|NaN|\[object/.test(document.body.innerText))return ['BADTEXT '+document.body.innerText.match(/.{0,30}(undefined|NaN|\[object).{0,20}/)[0]];
 if(F&&F.end){const e=F.end,bs=F.mech,rd=F.rd;AUTO=0;C(/^(繼續|爬起來)/);return ['F'+e+(bs?' 頭目':'')+rd,bs?e:'',rd]}
 if(F){if(!AUTO)C(/自動打/);return ['fight','',0,F.mech&&F.ms[0].hp/F.ms[0].mhp,F.wt]}
 if(!G.dg)return ['OUT '+MSG.map(m=>m[0]).join('|').slice(0,300)];
 const D=G.dg,m=dgMap(),h=H(),c=calc(h);
 if(PLAY&&PLAY.k==='rdp'){const o=PLAY.o,q=PLAY.q;let L;
  if(o.p==='res'||o.p==='fur'){const s=D.st.v||m.w0;const step=(s,i)=>{s=s.slice();if(o.p==='res')RVF[i].forEach(k=>s[k]^=1);else for(const k of [i,(i+1)%3])s[k]=(s[k]+1)%3;return s},ok=s=>o.p==='res'?!s.some(x=>x):new Set(s).size<2;let Q=[[s,[]]],seen={};let ans;while(Q.length){const [a,w]=Q.shift();if(ok(a)&&w.length){ans=w;break}if(seen[a])continue;seen[a]=1;for(let i=0;i<3;i++)Q.push([step(a,i),[...w,i]])}if(!ans)return ['UNSOLVABLE '+o.p+s];return [C(new RegExp('^轉(動水閥|水門)'+RDL.res[ans[0]]))]}
  if(o.p==='clk')return ['belt '+C(new RegExp('^'+(q.E.indexOf(q.go)+1)+'$'))];if(o.p==='crt')return [q.ok.length?C(new RegExp('^第 '+(q.ok[0]+1)+' 拍')):'NOBEAT'];if(o.p==='lan')return [PLAY.w?C(new RegExp('^'+q.real+' 盞')):C(new RegExp('^'+q.N[q.w]))]}
 if(h.hp<c.mhp*.6||h.mp<c.msp*.4){const x=C(/^坐下休息/);if(x)return [x]}
 const live=i=>dgLive(D,m.R[i]),me=D.at,here=live(me),mob=dgMob(D,m.R[me]);if(mob)return [C(/^(開打|挑戰)/)];
 const nx=(()=>{const lit=(D.st.l||[]).length;const want=o=>o.k==='chest'||o.k==='puz'||o.k==='vent'||(o.k==='note'&&!window._nt)||(o.k==='lamp'&&lit<4&&m.ord[lit]===o.v);return want})();
 const o=here.find(nx);if(o){if(o.k==='note')window._nt=1;return ['用 '+C(new RegExp('^'+(o.a||'').replace(/[()]/g,'.')||DGN[o.k][1]))||C(/箱/)]}
 let goal=null;if(m.way&&!rdOpen()[0]){const w=m.way,i=w.indexOf(me);if(i>=0&&i<w.length-1)goal=w[i+1]}
 if(goal==null){const T=m.R.map(q=>q.i).filter(i=>i!==7&&(dgMob(D,m.R[i])||live(i).some(nx)));if(rdOpen()[0])T.length=0,T.push(7);let Q=[[me,[]]],S={[me]:1};while(Q.length){const [a,w]=Q.shift();if(T.includes(a)&&w.length){goal=w[0];break}for(const b of m.R[a].e)if(!S[b]&&(b!==7||T.includes(7))){S[b]=1;Q.push([b,[...w,b]])}}}
 if(goal==null)return ['STUCK '+rdInfo()+' at'+me];const g=document.querySelector(`[data-dg="${goal}"]`);if(!g)return ['NOROOM '+goal];g.dispatchEvent(new MouseEvent('click',{bubbles:true}));return ['→'+goal]},ID);
 if(r[0]!==log[log.length-1]&&r[0]!=='fight')log.push(r[0]);if(r[3]&&!shot){shot=1;await p.waitForTimeout(1500);await p.screenshot({path:`/tmp/scr/rd_${ID}_1.png`})}if(r[3])rounds++;if(r[1]){won=r[1];rounds=r[2]}
 if(/^(OUT|STUCK|NOROOM|BADTEXT|UNSOLV|NOBEAT)/.test(r[0]))break;stuck=r[0]===last&&r[0]!=='fight'?stuck+1:0;last=r[0];if(stuck>8){log.push('LOOP');break}await p.waitForTimeout(r[0]==='fight'?200:60)}
await p.waitForTimeout(300);await p.screenshot({path:`/tmp/scr/rd_${ID}_2.png`});
if(/第.{0,3}次通過/.test(log.join(' ')))won='win';console.log(`${ID} 難${DF} ${JB} 隊友${MT} ${won==='win'?'過關':'沒過:'+won} ${Math.round((Date.now()-t0)/1000)}s 頭目${rounds}回合`,JSON.stringify(set),'\n ',log.join(' ').slice(won==='win'?-160:-700),'\n ',[...new Set(E)].join(' ; ')||'沒有錯誤');await b.close();srv.close()})()
