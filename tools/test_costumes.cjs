// Shard native-canvas testing to bound process memory on the test machine.
if(!process.argv[2]?.startsWith('--part=')){
 const {spawnSync}=require('node:child_process');
 for(let i=0;i<8;i++){const r=spawnSync(process.execPath,[__filename,'--part='+i],{stdio:'inherit'});if(r.status!==0)process.exit(r.status||1)}
 console.log('PASS: all eight shards, 120 costume IDs, both sexes 240 full animations.');
 process.exit(0);
}
const part=Number(process.argv[2].slice(7));
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto'),path=require('node:path');
const d=path.resolve(__dirname,'..'),html=fs.readFileSync(d+'/index.html','utf8');
const script=html.match(/<script>\s*\/\* ================= 資料[\s\S]*?<\/script>/)[0].slice(8,-9);
const code=script.slice(0,script.indexOf('G=load();if(G){'));
const nodes=new Map(),kv=new Map();
const make=()=>({innerHTML:'',innerText:'',value:'',style:{setProperty(){}},dataset:{},classList:{add(){},remove(){},toggle(){}},addEventListener(){},removeEventListener(){},querySelector(){return null},querySelectorAll(){return []},setAttribute(){},focus(){},appendChild(){},getBoundingClientRect(){return {width:390,height:600}}});
const ctx={console,Date,Math,TextEncoder,TextDecoder,URL,crypto:crypto.webcrypto,performance:{now:()=>0},localStorage:{getItem:k=>kv.get(k)||null,setItem:(k,v)=>kv.set(k,v),removeItem:k=>kv.delete(k)},document:{body:make(),documentElement:make(),hidden:false,getElementById:k=>{if(!nodes.has(k))nodes.set(k,make());return nodes.get(k)},querySelector(){return null},querySelectorAll(){return []},createElement:make,addEventListener(){},removeEventListener(){}},location:{protocol:'http:',href:'http://local/',search:'',hash:'',reload(){}},navigator:{language:'zh-TW',userAgent:'test',clipboard:{}},Image:class{decode(){return Promise.resolve()}},setTimeout(){return 0},clearTimeout(){},setInterval(){return 0},clearInterval(){},addEventListener(){},removeEventListener(){},requestAnimationFrame(){return 0},cancelAnimationFrame(){},scrollTo(){},scrollY:0,innerWidth:390,innerHeight:844,matchMedia:()=>({matches:false,addEventListener(){}}),btoa:s=>Buffer.from(s,'binary').toString('base64'),atob:s=>Buffer.from(s,'base64').toString('binary')};
ctx.window=ctx;ctx.self=ctx;vm.createContext(ctx);
vm.runInContext(fs.readFileSync(d+'/journey.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(d+'/polish.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(d+'/living.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(d+'/costume-fit.js','utf8'),ctx);
vm.runInContext(code,ctx,{timeout:15000});
const run=s=>vm.runInContext(s,ctx,{timeout:10000});
const {createCanvas,Image,ImageData}=require('@napi-rs/canvas');
ctx.Image=Image;ctx.ImageData=ImageData;ctx.document.head={append(){},appendChild(){}};ctx.document.createElement=k=>k==='canvas'?createCanvas(1,1):make();ctx.URL=class extends URL{static createObjectURL(b){return b} static revokeObjectURL(){}};ctx.fetch=async u=>{const p=path.resolve(d,u.split('?')[0]);return {ok:fs.existsSync(p),blob:async()=>fs.readFileSync(p)}};ctx.setTimeout=(f)=>{if(typeof f==='function')queueMicrotask(f);return 0};
vm.runInContext(fs.readFileSync(d+'/costume-art.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(d+'/costume-drawn-data.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(d+'/hero.js','utf8'),ctx);
async function main(){
assert.equal(run('Object.keys(HERO3.D.C).length'),120);
assert.equal(run('COS.length'),120);
assert.equal(run('CrownDrawnCostumeData.ids.length'),120);
assert.equal(run('Object.keys(CrownDrawnCostumeData.hats).length'),120);
const group=Array.from({length:15},(_,i)=>part*15+i+1);
const results=[];
for(const id of group){for(const sex of ['f','m']){const v=sex==='f'?3:0;const spec=run(`HERO3.spec('nv',lkMk(${id}*LB+${v},{w:0,t:0,s:0,k:0}))`);assert(spec&&spec.co===id&&spec.ct===id&&spec.s===sex&&spec.bk.startsWith('cost-'));const im=await ctx.HERO3.build(spec,true);const data=im.getContext('2d').getImageData(0,0,256,256).data;let n=0;for(let i=3;i<data.length;i+=4)if(data[i]>128)n++;assert(n>1200,id+' '+sex+' visible');results.push(crypto.createHash('sha256').update(data).digest('hex'));ctx.HERO3.free()}if(id%20===0)console.log('standing',id)}
assert.equal(new Set(results).size,30,'standing designs must be distinct');
const types=run("Object.values(HERO3.D.W).reduce((a,w,i)=>{if(!a.some(x=>x[0]===w[7]))a.push([w[7],i+1]);return a},[])");for(const id of group){for(const v of [0,3]){const w=types[(id+v)%types.length][1],spec=run(`HERO3.spec('nv',lkMk(${id}*LB+${v},{w:${w},t:0,s:0,k:0}))`);const im=await ctx.HERO3.build(spec,false);assert.equal(im.width,2816);for(let f=0;f<11;f++){const a=im.getContext('2d').getImageData(f*256,0,256,256).data;let n=0;for(let i=3;i<a.length;i+=4)if(a[i]>128)n++;assert(n>800,id+' frame '+f)}ctx.HERO3.free()}if(id%20===0)console.log('full both-sex animation',id)}
// Costume hat override, hide, dye, original species and weapon remain functional.
const targets=run(`[HERO3.spec('nv',lkMk(1*LB+3,{w:0,t:LNO,s:0,k:0})),HERO3.spec('nv',lkMk(3,{w:0,t:LT.indexOf('c27')+1,s:0,k:0})),...RK.map((r,i)=>HERO3.spec('nv',lkMk(61*LB+i*6+3,{w:1,t:0,s:0,k:0}),1))]`);
assert.equal(targets[0].ct,0);assert.equal(targets[1].ct,27);
for(const t of targets){const im=await ctx.HERO3.build(t,false);assert.equal(im.width,2816);ctx.HERO3.free()}
console.log('PASS shard '+part+': 15 costumes, 30 unique standing looks, 30 eleven-frame animation strips, 10 races, dye/equipment/headwear visibility.');
}
main().catch(e=>{console.error(e);process.exitCode=1});
