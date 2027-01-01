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
ctx.Image=Image;ctx.ImageData=ImageData;ctx.document.head={append(){},appendChild(){}};ctx.document.createElement=k=>k==='canvas'?createCanvas(1,1):make();ctx.URL=class extends URL{static createObjectURL(b){return b} static revokeObjectURL(){}};ctx.fetch=async u=>{const p=path.resolve(d,u.split('?')[0]);return {ok:fs.existsSync(p),blob:async()=>fs.readFileSync(p)}};ctx.setTimeout=(f)=>{if(typeof f==='function'&&f.name!=='pump')queueMicrotask(f);return 0};
vm.runInContext(fs.readFileSync(d+'/costume-art.js','utf8'),ctx);
vm.runInContext(fs.readFileSync(d+'/costume-drawn-data.js','utf8'),ctx);
run('render=()=>{}');
vm.runInContext(fs.readFileSync(d+'/hero.js','utf8'),ctx);

async function main(){
 const all=run('CrownDrawnCostumeData.ids'),ids=process.argv.slice(2).length?process.argv.slice(2).map(Number):all.slice(0,12);const out=createCanvas(ids.length*190,2*230),g=out.getContext('2d');g.fillStyle='#273646';g.fillRect(0,0,out.width,out.height);
 for(let i=0;i<ids.length;i++)for(const [j,v] of [3,0].entries()){
 const id=ids[i],spec=run(`HERO3.spec('nv',lkMk(${id}*LB+${v},{w:0,t:0,s:0,k:0}))`);
 assert(spec&&spec.bk.startsWith('cost-')&&spec.co===id&&spec.ct===id);if(!process.env.COSTUME_BODY_ONLY)assert(run(`!!HERO3.D.C[${id}].drawnHat`));
 for(const act of ['', 'down']){
 const fallback=run(`hero('nv',lkMk(${id}*LB+${v},{w:0,t:0,s:0,k:0}),'',false,${JSON.stringify(act)})`);
 assert(fallback.includes('b-cost-'+String(id).padStart(3,'0')+'-'));
 assert(!fallback.includes('costume-stand-'));
 if(!process.env.COSTUME_BODY_ONLY){assert(fallback.includes('drawn-hats-'));assert(!fallback.includes('costume-hats.webp'))}
 if([61,112].includes(id)&&!act)assert(fallback.includes('drawn-backs-1'));
 }
 const im=await ctx.HERO3.build(spec,false);assert.equal(im.width,2816,'costume '+id+' gender '+v);
 for(let k=0;k<11;k++){const a=im.getContext('2d').getImageData(k*256,0,256,256).data;let n=0;for(let q=3;q<a.length;q+=4)if(a[q]>128)n++;assert(n>700,id+' '+v+' '+k)}
 g.drawImage(im,0,0,256,256,i*190,j*230,190,190);g.fillStyle='#f2e7cf';g.font='14px sans-serif';g.fillText(id+' '+(j?'male':'female'),i*190+60,j*230+213);ctx.HERO3.free();
 const armed=run(`HERO3.spec('nv',lkMk(${id}*LB+${v},{w:1,t:0,s:0,k:0}))`),a=await ctx.HERO3.build(armed,false);assert.equal(a.width,2816,'equipped '+id+' '+v);
 // Regression: the ice outfit on a human with a dagger must not contain a duplicated floating blade.
 if(id===20){const dat=a.getContext('2d').getImageData(0,0,256,256).data;let ghost=0;for(let y=0;y<100;y++)for(let x=200;x<256;x++)if(dat[(y*256+x)*4+3]>128)ghost++;assert(ghost===0,'floating duplicated weapon '+v)}
 ctx.HERO3.free();
 }
 if(process.env.COSTUME_BACK_TEST){
 const list=run('Object.keys(CrownDrawnCostumeData.backs).map(Number)');
 const naked=run("HERO3.spec('nv',lkMk(20*LB+3,{w:0,t:0,s:0,k:0}))");
 const base=await ctx.HERO3.build(naked,true);const hash=a=>crypto.createHash('sha256').update(a.toBuffer('image/png')).digest('hex');
 const backBoard=createCanvas(6*190,Math.ceil(list.length/6)*200),bg=backBoard.getContext('2d');bg.fillStyle='#273646';bg.fillRect(0,0,backBoard.width,backBoard.height);
 for(const [i,b] of list.entries()){
 const opt=run(`HERO3.spec('nv',lkMk(20*LB+3,{w:0,t:0,s:0,k:${b}}))`);
 assert(opt.k===b,'manual back '+b);
 const fallback=run(`hero('nv',lkMk(20*LB+3,{w:0,t:0,s:0,k:${b}}),'',false,'')`);assert(fallback.includes('drawn-backs-1'));
 const frame=await ctx.HERO3.build(opt,true);assert.notEqual(hash(frame),hash(base),'back visible '+b);
 const x=i%6*190,y=Math.floor(i/6)*200;bg.drawImage(frame,x,y,190,190);bg.fillStyle='#fff';bg.fillText(b,x+90,y+194);ctx.HERO3.free();
 }fs.writeFileSync('/tmp/redraw-back-board.png',backBoard.toBuffer('image/png'));console.log('PASS manual 24 painted back layers + initial fallback');
 }
 fs.writeFileSync('/tmp/redraw-prototype.png',out.toBuffer('image/png'));console.log('PASS actual native-frame integration:',ids,'both sexes, all poses, actual raster body'+(process.env.COSTUME_BODY_ONLY?' (headwear pending).':' and fitted headwear.'))
}
main().catch(e=>{console.error(e);process.exitCode=1});
