/* ================= 新的小人 =================
   由 site-config.js 載入，蓋掉 index.html 的 hero()。遊戲資料和存檔格式都不變。
   圖在 n/：b-職業或種族-m/f 身體 24 格、h-種族-長相 頭 6 格，w 武器、t 頭飾、k 背飾、s 盾牌、tail、wing。
   頭和身體在瀏覽器裡疊成一長條 11 格：站 2、走 4、倒 1、出手 4，存成 blob 網址重複用。
   身體和頭的圖裡，皮膚的透明度是 254，其他是 255，這樣才知道哪裡要換膚色。
   時裝：costume-art.js 提供 120 套獨立版型、圖騰、帽飾，與原始動作骨架合成。 */
(()=>{
const D=/*DATA*/null;
if(typeof CrownCostumeArt!=='undefined')Object.assign(D.C,CrownCostumeArt.list);
if(typeof CrownDrawnCostumeData!=='undefined'){Object.assign(D.B,CrownDrawnCostumeData.bodies);for(const id of CrownDrawnCostumeData.ids){const k='cost-'+String(id).padStart(3,'0');D.C[id]={...D.C[id],f:k,m:k,raster:true}}for(const [k,v] of Object.entries(CrownDrawnCostumeData.hats)){if(D.C[k])D.C[k].drawnHat=v}}
const N_='n/',Q='?v=/*VER*/',U=.6,FW=256*U,OX=64-128*U,OY=120-216*U,KINDS={a:{slash:12,thrust:16,cast:20},b:{slash:12,shoot:16,cast:20},c:{slash:12,thrust:16,shoot:20},d:{slash:12,shoot:16,strum:20}};
const FB={punch:['thrust','slash'],strum:['cast'],cast:['strum','slash'],thrust:['slash'],shoot:['cast','slash'],slash:[]};
const FACES={stand:[0,0],walk:[0,0,0,0],down:[2],slash:[0,3,4,0],thrust:[0,0,4,0],shoot:[0,0,3,0],cast:[0,0,4,0],strum:[0,5,5,5]};
const TEMP={};
/* 三轉：二轉的衣服換顏色，加披風和腳下的光。[色相轉幾度, 光的顏色] */
const T3={kn:[150,'#ffd76a'],cr:[-150,'#9fd4ff'],wz:[-70,'#8fb4ff'],sa:[90,'#7dffd9'],hu:[-60,'#ffe08a'],ba:[-90,'#ffb3e6'],pr:[-40,'#fff3b0'],mo:[-130,'#8fd0ff'],as:[-90,'#c08cff'],rg:[-120,'#8fb4ff'],bs:[-170,'#ffb070'],al:[120,'#a6ff8f'],bt:[60,'#8fffb0'],nc:[150,'#d28cff'],dr:[-70,'#ffd27a'],sn:[130,'#ff9a9a'],bm:[-40,'#ff9a5a']};
/* 手的位置（人朝右，256 格）：每個動作的 [拿武器的手, 前面那隻手] */
const HAND={m:{stand:[115,161,161,158,118,161,161,157],walk:[102,150,166,136,121,156,158,154,105,150,157,138,113,156,152,154],slash:[111,152,156,148,115,93,163,137,170,167,96,160,121,140,150,144],thrust:[113,140,151,143,109,140,153,144,182,123,113,140,120,141,156,139],shoot:[108,123,170,139,106,122,174,132,111,123,184,122,98,135,172,136],cast:[133,134,150,128,103,113,157,109,141,125,171,123,103,158,152,156],strum:[131,144,155,125,117,123,139,140,118,134,146,142,104,159,144,142]},
f:{stand:[121,160,150,158,121,160,150,158],walk:[106,149,162,137,122,155,150,152,105,149,157,138,114,156,150,156],slash:[111,152,154,149,112,96,158,138,166,168,104,160,127,145,149,145],thrust:[116,141,149,145,108,141,148,145,179,124,116,141,121,142,154,141],shoot:[109,124,174,132,109,126,162,133,124,119,180,124,121,144,157,143],cast:[133,135,151,135,104,117,155,116,139,127,165,126,106,157,145,155],strum:[133,138,151,125,129,139,147,127,122,130,145,136,117,146,138,143]}};
const SHOOTC={m:[105,116,159,110,105,116,159,110,126,127,168,122,88,130,175,122],f:[106,118,171,124,106,118,171,124,124,125,171,124,90,132,169,132]};
/* 武器的角度：0 朝右、逆時針。站和走用 idle */
const ANG={slash:[165,125,-28,200],thrust:[8,8,0,8],cast:[80,100,38,95],shoot:[0,0,0,0],strum:[0,0,0,0]},IDLE={'匕':220,'劍':232,'巨劍':217,'矛':72,'杖':72,'鈍':245,'斧':235,'通':96,'腕刃':-60};
const img={},trim=()=>{const L=Object.keys(img).filter(k=>/^[bh]-/.test(k));for(const k of L.slice(0,-12)){const u=img[k].u;if(u)URL.revokeObjectURL(u);delete img[k]}},load=f=>img[f]||(img[f]=new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{delete img[f];no(new Error(f))};const u=N_+f+'.webp'+Q;/* 先抓成 blob，畫布才讀得到像素（試玩版的網頁框裡直接用圖會被擋） */fetch(u).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{i.src=URL.createObjectURL(b);if(img[f])img[f].u=i.src}).catch(()=>{i.src=u})}));
/* iPhone 的畫布總量有上限（約 384 MB），而且丟掉的畫布不會馬上還回去，所以畫布一律重複用，疊完一個人就全部收回 */
let pool=[],used=[];const cv=(w,h)=>{const c=pool.pop()||document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,w,h);used.push(c);return c},own=c=>{used=used.filter(x=>x!==c);return c},free=()=>{pool.push(...used);used=[];while(pool.length>120){const c=pool.pop();c.width=c.height=0}},cx=c=>c.getContext('2d',{willReadFrequently:true});
const px=(im,x,y,w,h)=>{const c=cv(w,h),g=cx(c);g.imageSmoothingEnabled=false;g.drawImage(im,x,y,w,h,0,0,w,h);return g.getImageData(0,0,w,h)};
const put=d=>{const c=cv(d.width,d.height);cx(c).putImageData(d,0,0);return c};
/* 點陣放大兩倍再轉，斜的邊才不會碎。回傳轉好的畫布 */
function up2(d){const {width:w,height:h,data:a}=d,s=new Uint32Array(a.buffer),o=new ImageData(w*2,h*2),t=new Uint32Array(o.data.buffer);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=s[y*w+x],b=y?s[y*w-w+x]:0,q=y<h-1?s[y*w+w+x]:0,l=x?s[y*w+x-1]:0,r=x<w-1?s[y*w+x+1]:0,k=(y*2*w+x)*2;t[k]=l===b&&b!==r&&l!==q?l:e;t[k+1]=b===r&&b!==l&&r!==q?r:e;t[k+w*2]=l===q&&l!==b&&q!==r?l:e;t[k+w*2+1]=q===r&&b!==r&&l!==q?r:e}return o}
const crisp=c=>{const g=cx(c),d=g.getImageData(0,0,c.width,c.height),a=d.data;for(let i=3;i<a.length;i+=4)a[i]=a[i]>110?255:0;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.putImageData(d,0,0);return c};
const acc={};async function item(sh,r){const k=sh+r[0]+'_'+r[1];if(!acc[k]){const im=await load(sh);acc[k]=own(put(up2(up2(px(im,r[0],r[1],r[2],r[3])))));const L=Object.keys(acc);if(L.length>24){const c=acc[L[0]];delete acc[L[0]];c.width=c.height=0}}const c=acc[k];delete acc[k];return acc[k]=c/* 剛用過的排到最後，才不會丟掉正在用的 */}
/* 把一件東西畫到 256 的格子上：抓點 gx,gy（原圖座標）放在 x,y，轉 deg 度 */
function stamp(im,gx,gy,x,y,s,deg){const c=cv(256,256),g=cx(c);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.translate(x,y);g.rotate(-deg*Math.PI/180);g.scale(s/4,s/4);g.drawImage(im,-gx*4,-gy*4);return crisp(c)}
/* Weapons were drawn as tiny inventory-sized art. Normalize the actual
   silhouette to the character hand scale, then add a crisp dark pixel edge.
   No change to the equipment ID, stats, or source artwork. */
function weaponScale(W,dw){const type=W[7],size=Math.max(W[2],W[3]);
 const limits={'匕':[48,57],'劍':[55,81],'巨劍':[76,101],'矛':[100,127],'杖':[96,125],'弓':[64,105],'斧':[66,101],'鈍':[50,88],'銃':[42,85],'琴':[50,86],'書':[29,56],'拳套':[18,32],'腕刃':[25,45],'通':[42,90]}[type]||[36,96];
 const target=Math.max(limits[0],Math.min(limits[1],size*1.7));return target/Math.max(1,size)*(dw?.86:1)}
function stampWeapon(im,gx,gy,x,y,s,deg){const c=stamp(im,gx,gy,x,y,s,deg),g=cx(c),d=g.getImageData(0,0,256,256),a=d.data,o=new ImageData(256,256),v=o.data;
 for(let y=1;y<255;y++)for(let x=1;x<255;x++){const i=(y*256+x)*4;if(a[i+3])continue;let found=false;
  for(const k of [-256,-1,1,256,-257,-255,255,257])if(a[i+k*4+3]){found=true;break}
  if(found){v[i]=35;v[i+1]=30;v[i+2]=39;v[i+3]=255}}
 const r=put(o);cx(r).drawImage(c,0,0);return r}
const hue=(r,g,b,deg)=>{const m=Math.max(r,g,b),n=Math.min(r,g,b),c=m-n;if(c<14)return null;let h=m===r?((g-b)/c+6)%6:m===g?(b-r)/c+2:(r-g)/c+4;h=(h+deg/60+12)%6;const x=c*(1-Math.abs(h%2-1)),i=Math.floor(h),t=[[c,x,0],[x,c,0],[0,c,x],[0,x,c],[x,0,c],[c,0,x]][i];return [t[0]+n,t[1]+n,t[2]+n]};
const LUM=(252*.3+212*.6+168*.1);
/* 時裝換色：每個顏色先分類（和 cos.py 的 cls 一樣），再照亮度換成指定的顏色 */
const cls=(r,g,b)=>{const m=Math.max(r,g,b),n=Math.min(r,g,b),c=m-n;if(c<16||c<m*.2)return m>=125?'W':'K';let h=(m===r?((g-b)/c+6)%6:m===g?(b-r)/c+2:(r-g)/c+4)*60;const k=h<14||h>=330?'R':h<38?'O':h<56?'Y':h<160?'G':h<200?'C':h<250?'B':'P';return (k==='O'||k==='Y')&&c<m*.42?(m>=125?'W':'K'):k};
const ramp=(L,q)=>{const v=L/q[4];return [1,2,3].map(i=>v<=1?q[i]*v:q[i]+(255-q[i])*Math.min(1,(v-1)*.75))};
/* q：換色表；dy：染色 [目標色相, 原本主色相]，算法和 index.html 的 dyRGB 一樣 */
function paint(a,C,dy){const M={},cc={};for(const q of C||[])for(const k of q[0])M[k]=q;for(let i=0;i<a.length;i+=4){if(a[i+3]!==255)continue;const r=a[i],g=a[i+1],b=a[i+2],id=r<<16|g<<8|b;let o=cc[id];if(!o){const L=r*.3+g*.59+b*.11;o=[r,g,b];if(L>26){const q=M[cls(r,g,b)];if(q)o=ramp(L,q);if(dy)o=dyRGB(...o,...dy)}cc[id]=o}a[i]=o[0];a[i+1]=o[1];a[i+2]=o[2]}}
function spec(job,l,d=0){const p=lkP(l),b=p.b%LB,r=RK[Math.floor(b/6)],v=b%6,s=v>2?'f':'m',co=Math.floor(p.b/LB),C=D.C[co],t3=!co&&isThird(job),j=sec(job);let bk=(j==='nv'?r:j)+'-'+s,dg=t3&&T3[j]?T3[j][0]:0;if(!D.B[bk]&&TEMP[bk]){dg+=TEMP[bk][1];bk=TEMP[bk][0]}if(C){bk=C[s]+'-'+s;dg=0}if(co&&!C||!D.B[bk])return null;
 const w=p.w?D.W[p.w-1]:null;let t=p.t===LNO?0:p.t,ct=0;if(t&&/^c\d+$/.test(LT[t-1]||'')){const id=+LT[t-1].slice(1);if(D.C[id]){ct=id;t=0}}if(!p.t&&C)ct=co;if(!t&&!co&&!ct&&JHATS.includes(j)&&p.t!==LNO)t=LT.indexOf(j)+1;let k=p.k;if(!k&&t3)k=LBK.indexOf('披風')+1;const dy=co?d&7:0;return {r,v,s,j,t3,bk,dg,co,ct,dy,fx:!!(d&8),w:w?p.w:0,t:D.T[t-1]?t:0,k:D.K[k-1]?k:0,sh:D.S[p.s-1]?p.s:0,sq:r==='dwarf'&&(j!=='nv'||!!co)&&C?.[s]!=='dwarf'}}
const keyOf=o=>[o.r,o.v,o.bk,o.dg,o.w,o.t,o.k,o.sh,o.sq?1:0,o.co,o.ct,o.dy].join('_');
async function build(o,one){
 const hd=D.H[o.r+'-'+o.v],bd=D.B[o.bk],W=o.w?D.W[o.w-1]:null,ty=W?W[7]:'';const [bi,hi]=await Promise.all([load('b-'+o.bk),load(`h-${o.r}-${o.v}`)]);
 const wi=W&&await item('w',W),ti=o.t&&await item('t',D.T[o.t-1]),backId=o.k||({61:6,112:25})[o.co],drawnBack=typeof CrownDrawnCostumeData!=='undefined'&&CrownDrawnCostumeData.backs[backId],backIm=drawnBack&&await load(drawnBack.file),ki=o.k&&!drawnBack&&await item('k',D.K[o.k-1]),si=o.sh&&await item('s',D.S[o.sh-1]);
 const costume=D.C[o.co],ctail=costume&&costume.extras.some(x=>['foxtail','cat tail','pufftail','fin'].includes(x));const tl=o.r==='tail'?[2,3,4][o.v%3]:({horn:0,ember:1,demon:5})[o.r],tim=tl!=null&&await load('tail'),win=(o.r==='fin'&&!o.k&&!drawnBack)&&await load('wing');
 const co=o.co&&D.C[o.co],dyd=o.dy?[DYE[dyL(o.co)[o.dy-1]][1],COSDH[o.co]/100]:0;
 const K=bd.drawn?{slash:1,thrust:1,shoot:1,cast:1,strum:1}:KINDS[bd.k];let act=ty?ACTOF[ty]:(JACT[o.j]||'slash').split(' ')[0];if(!K[act])act=(FB[act]||[]).find(a=>K[a])||'slash';
 const HA=HAND[o.s],drawnActions={slash:[6,6,7,0],thrust:[6,8,8,0],shoot:[9,9,9,0],cast:[10,10,11,0],strum:[10,11,10,0]},F=(bd.drawn?[['stand',0,0],['stand',1,0],['walk',0,1],['walk',1,2],['walk',2,3],['walk',3,4],['down',0,5],...drawnActions[act].map((f,i)=>[act,i,f])]:[['stand',0,0],['stand',1,1],['walk',0,6],['walk',1,7],['walk',2,8],['walk',3,9],['down',0,3],[act,0,K[act]],[act,1,K[act]+1],[act,2,K[act]+2],[act,3,K[act]+3]]).slice(0,one?1:11);
 const sk=hd.s,tint=Math.max(Math.abs(sk[0]/252-1),Math.abs(sk[1]/212-1),Math.abs(sk[2]/168-1))>.12,out=cv(256*F.length,256),og=cx(out);
 const sx=o.sq?1.14:1,sy=o.sq?.76:1,fit=(x,y)=>[128+(x-128)*sx,216+(y-216)*sy];
 for(let n=0;n<F.length;n++){const [ph,q,f]=F[n];let b=px(bi,f%6*256,Math.floor(f/6)*256,256,256);
  const sm=new ImageData(256,256);if(co&&dyd)paint(b.data,[],dyd);{const a=b.data;for(let i=0;i<a.length;i+=4){if(!a[i+3])continue;if(a[i+3]>250&&a[i+3]<255){sm.data[i+3]=255;if(tint){const t=(a[i]*.3+a[i+1]*.6+a[i+2]*.1)/LUM;a[i]=Math.min(255,sk[0]*t);a[i+1]=Math.min(255,sk[1]*t);a[i+2]=Math.min(255,sk[2]*t)}}else if(o.dg){const c=hue(a[i],a[i+1],a[i+2],o.dg);if(c){a[i]=c[0];a[i+1]=c[1];a[i+2]=c[2]}}a[i+3]=255}}
  let [nx,ny]=[bd.n[f*2],bd.n[f*2+1]];if(o.sq){const c=cv(256,256),g=cx(c);g.imageSmoothingEnabled=false;g.translate(128,216);g.scale(sx,sy);g.drawImage(put(b),-128,-216);b=g.getImageData(0,0,256,256);g.clearRect(0,0,256,256);g.drawImage(put(sm),-128,-216);sm.data.set(g.getImageData(0,0,256,256).data);[nx,ny]=fit(nx,ny).map(Math.round)}
  const dw=o.r==='dwarf',big=dw&&o.v<3,k=FACES[ph][q],hw=hd.w,h=px(hi,k*hw,0,hw,hw),hx=hd.c[k*2],hy=hd.c[k*2+1];let ox=Math.round(nx+(ph==='down'?6:4)-hx),oy;
  const A=b.data,HD=h.data;if(ph==='down'){let lo=0,gd=0;for(let y=0;y<hw;y++)for(let x=0;x<hw;x++)if(HD[(y*hw+x)*4+3])lo=y;for(let y=0;y<256;y++)for(let x=0;x<256;x++)if(A[(y*256+x)*4+3])gd=y;oy=gd-1-lo}else oy=Math.round(ny+(big?4:6)-hy);
  const cX=ox+hx,cY=oy+hy,res=cv(256,256),g=cx(res),fr=new ImageData(256,256),bk=new ImageData(256,256),R=fr.data,B=bk.data,up=ph==='slash'&&q===1||ph==='cast'&&q===1;
  for(let y=0;y<hw;y++)for(let x=0;x<hw;x++){const i=(y*hw+x)*4;if(!HD[i+3])continue;const Xx=x+ox,Yy=y+oy;if(Xx<0||Yy<0||Xx>255||Yy>255)continue;const m=(Yy*256+Xx)*4;B[m]=HD[i];B[m+1]=HD[i+1];B[m+2]=HD[i+2];B[m+3]=255;
   let on=ph==='down'||big||Yy<=cY+2.5&&Xx>=cX-24||Xx>=cX+9;if(on&&up&&!big&&A[m+3]&&Yy<ny+3&&Math.abs(Xx-nx)>11&&HD[i+3]===255)on=false;if(on){R[m]=HD[i];R[m+1]=HD[i+1];R[m+2]=HD[i+2];R[m+3]=255}}
  const [pX,pY]=bd.drawn?fit(bd.p[f*2],bd.p[f*2+1]):fit(D.P[o.s][(ph==='strum'?f+8:ph==='thrust'||bd.k==='c'&&f>19?(ph==='thrust'?f+8:f):f)*2],D.P[o.s][(ph==='strum'||ph==='thrust'?f+8:f)*2+1]);
  /* 後面：披風背包、翅膀、尾巴 */
  if(backIm&&ph!=='down'){const c=cv(256,256),z=cx(c),s=dw?.8:1,bob=ph==='walk'?(q%2?1:-1):0;z.imageSmoothingEnabled=true;z.drawImage(backIm,drawnBack.x,drawnBack.y,256,256,nx-8-drawnBack.ax*s,ny+8+bob-drawnBack.ay*s,256*s,256*s);g.drawImage(crisp(c),0,0)}
  if(ki&&ph!=='down'){const r=D.K[o.k-1];g.drawImage(stamp(ki,61-r[4],44-r[5],nx-13,ny+4,dw?1.45:1.7,0),0,0)}
  if(win&&ph!=='down'){const wf=ph==='stand'?1:ph==='walk'?(q%2?1:2):[1,2,3,2][q],s=.92;g.imageSmoothingEnabled=true;const c=cv(256,256),z=cx(c);z.drawImage(win,wf*256,0,256,256,nx-2-129*s,ny+18-104*s,256*s,256*s);g.drawImage(crisp(c),0,0)}
  if(tim&&ph!=='down'){const c=cv(256,256),z=cx(c),s=tl===3?.62:tl===2?.95:.85,rx=tl===3?94:106,ry=[118,120,122,100,114,115][tl]-0,fq=(ph==='stand'?q*2:q)%4;z.imageSmoothingEnabled=true;z.drawImage(tim,fq*128,tl*128,128,128,pX+(tl===3?-6:2)-rx*s,pY-2-ry*s,128*s,128*s);crisp(c);const d=z.getImageData(0,0,256,256),a=d.data,hc=tl===5?[120,58,62]:tl===0?hd.h.map(v=>v*.6+60):hd.h,hl=Math.max(70,(hc[0]*.3+hc[1]*.6+hc[2]*.1));for(let i=0;i<a.length;i+=4)if(a[i+3]&&Math.abs(a[i]-a[i+2])<40){const v=a[i+1],t=v>185?null:v/105;if(t){a[i]=Math.min(255,hc[0]*t);a[i+1]=Math.min(255,hc[1]*t);a[i+2]=Math.min(255,hc[2]*t)}}z.putImageData(d,0,0);g.drawImage(c,0,0)}
  g.drawImage(put(bk),0,0);const bc=put(b);g.drawImage(bc,0,0);g.drawImage(put(fr),0,0);
  /* 頭飾：時裝專屬頭飾使用新畫法，手動裝備其它頭飾或隱藏仍優先。 */
  if(o.ct&&D.C[o.ct]){const hc=cv(256,256),z=cx(hc),hat=D.C[o.ct].drawnHat;if(hat){const im=await load(hat.file),sc=Math.max(.72,Math.min(1.37,hd.t/47))*(dw?.96:1);z.translate(cX-8,cY-hd.t+5);if(ph==='down')z.rotate(-.4);z.scale(sc,sc);z.drawImage(im,hat.x,hat.y,256,256,-hat.ax,-hat.ay,256,256)}z.setTransform(1,0,0,1,0,0);crisp(hc);if(dyd&&o.ct===o.co){const dd=z.getImageData(0,0,256,256);paint(dd.data,[],dyd);z.putImageData(dd,0,0)}g.drawImage(hc,0,0)}
  if(ti){const r=D.T[o.t-1],ty_=cY-hd.t,lion=LT[o.t-1]==='獅鬃頭套',s=(dw?Math.min(1.75,(hd.t+2)/30):(hd.t+2)/30)*(lion?1.12:1),tc=stamp(ti,61-r[4],23-r[5],cX-(lion?3:10),lion?cY-47:ty_+(big?12:2),s,ph==='slash'&&q===2||k===4?-10:ph==='down'?-14:0);if(lion){const z=cx(tc);z.setTransform(1,0,0,1,0,0);z.globalCompositeOperation='destination-out';z.beginPath();z.ellipse(cX-3,cY-13.5,16.2,15.3,0,0,7);z.fill()}if(dyd&&LT[o.t-1]==='c'+o.co){const z=cx(tc),d=z.getImageData(0,0,256,256);paint(d.data,null,dyd);z.putImageData(d,0,0)}g.drawImage(tc,0,0)}
  /* 武器，再把手蓋回去 */
  if(ph!=='down'){const T=bd.k==='c'&&ph==='shoot'?SHOOTC[o.s]:HA[ph],baseBody=D.B['salt-'+o.s],dx=bd.n[f*2]-baseBody.n[f*2],dy=bd.n[f*2+1]-baseBody.n[f*2+1],[ax,ay]=bd.drawn?fit(bd.h[f*4],bd.h[f*4+1]):fit(T[q*4]+dx,T[q*4+1]+dy),[fx,fy]=bd.drawn?fit(bd.h[f*4+2],bd.h[f*4+3]):fit(T[q*4+2]+dx,T[q*4+3]+dy),ws=W?weaponScale(W,dw):(dw?1.4:1.65),hand=(x,y,r=9)=>{/* 只蓋手（離中心最近的那塊皮膚和它的黑邊），不能連旁邊的衣服一起蓋，不然刀柄會不見。戴手套的找不到皮膚，就蓋小一點的圓 */
    x=Math.round(x);y=Math.round(y);const S=sm.data,A=b.data,inn=(X,Y,q)=>(X-x)**2+(Y-y)**2<=q*q;let bx=-1,bd=99;for(let Y=y-r;Y<=y+r;Y++)for(let X=x-r;X<=x+r;X++){const e=(X-x)**2+(Y-y)**2;if(e<bd&&S[(Y*256+X)*4+3]){bd=e;bx=Y*256+X}}
    const o=new ImageData(256,256),O=o.data,cp=i=>{for(let e=0;e<4;e++)O[i*4+e]=A[i*4+e]};let n=0;if(bx>=0){const Z=[bx],V=new Set(Z);while(Z.length){const i=Z.pop();n++;for(const e of [1,-1,256,-256]){const j=i+e,X=j&255,Y=j>>8;if(V.has(j)||!inn(X,Y,r))continue;if(S[j*4+3]){V.add(j);Z.push(j)}else if(A[j*4]+A[j*4+1]+A[j*4+2]<200)cp(j)}cp(i)}}
    if(n<18)for(let Y=y-6;Y<=y+6;Y++)for(let X=x-6;X<=x+6;X++)if(inn(X,Y,5.5))cp(Y*256+X);g.drawImage(put(o),0,0)};
   if(si&&!(ph==='slash'&&q===2)){const r=D.S[o.sh-1];g.drawImage(stamp(si,r[2]/2,r[3]/2,fx+2,fy-4,dw?1.4:1.65,0),0,0)}
   if(wi){const inA=ph!=='stand'&&ph!=='walk';
    if(ty==='弓'){const a=inA&&ph==='shoot',x=fx,y=fy;g.drawImage(stampWeapon(wi,W[4],W[5],x,y,ws,a?0:-18),0,0);hand(x,y,7)}
    else if(ty==='銃'){const a=inA;g.drawImage(stampWeapon(wi,W[4],W[5],a?(ax*2+fx)/3:ax,a?(ay*2+fy)/3+2:ay,ws,a?Math.atan2(ay-fy,fx-ax)*57.3*.5:-62),0,0);hand(ax,ay,8);if(a)hand(fx,fy,7)}
    else if(ty==='琴'){const a=ph==='strum';g.drawImage(stampWeapon(wi,W[4],W[5],a?nx+3:nx-13,a?ny+44:ny+40,ws*1.05,a?0:60),0,0);if(a){hand(ax,ay,9);hand(fx,fy,9)}}
    else if(ty==='書'){g.drawImage(stampWeapon(wi,W[4],W[5],fx+2,fy-9,ws*1.1,0),0,0);hand(fx,fy+2,7)}
    else if(ty==='拳套'||ty==='腕刃'){const d=ty==='腕刃'?(inA?(ph==='thrust'?0:ANG[act][q]):-60)-W[6]:0;for(const [x,y] of [[ax,ay],[fx,fy]])g.drawImage(stampWeapon(wi,W[4],W[5],x,y,ws,d),0,0)}
    else{const a=inA?(ACTOF[ty]!==ph&&ph==='cast'?[80,100,38,95]:ANG[ph])[q]:IDLE[ty]??96;const pole=!inA&&['矛','杖','通'].includes(ty),x=pole?fx:ax,y=pole?fy:ay;g.drawImage(stampWeapon(wi,W[4],W[5],x,y,ws,a-W[6]),0,0);hand(x,y,ty==='匕'?6:8)}}}
  og.save();og.translate(n*256+256,0);og.scale(-1,1);og.drawImage(res,0,0);og.restore();
  if(n%3===2)await new Promise(r=>setTimeout(r))}
 return out}
/* ---------- 佇列：一次疊一個，疊好就把畫面上等著的補上 ---------- */
const done={},raw={},bad={},wait=[],seen={};let busy=0;window.HERO_ERR=[];
function pruneFinished(){const keys=Object.keys(done);if(keys.length<=72)return;const visible=new Set([...document.querySelectorAll('image[href]')].map(e=>e.getAttribute('href')));
 for(const k of keys){if(Object.keys(done).length<=64)break;const u=done[k];if(visible.has(u)||wait.some(w=>w[0]===k))continue;
 if(u.startsWith('blob:'))URL.revokeObjectURL(u);delete done[k];delete raw[k];delete seen[k];delete bad[k];delete okU[u]}}
const fill=k=>{setTimeout(()=>probe(done[k]));document.querySelectorAll(`image[data-hk="${k}"]`).forEach(e=>{e.setAttribute('href',done[k]);if(e.dataset.w){e.setAttribute('width',e.dataset.w);e.setAttribute('class',e.dataset.c)}e.removeAttribute('data-hk')});
 /* 整套還沒好，先放一格站著的 */
 if(k.endsWith('_b'))document.querySelectorAll(`image[data-hk="${k.slice(0,-2)}"]:not([href])`).forEach(e=>{e.setAttribute('href',done[k]);e.setAttribute('width',FW);e.setAttribute('class','')})};
async function pump(){if(busy)return;busy=1;while(wait.length){const [k,o,one]=wait.shift();try{const c=await build(o,one);let b=await new Promise(r=>c.toBlob(r));if(b)raw[k]=b;done[k]=b?URL.createObjectURL(b):c.toDataURL();fill(k)}catch(e){if((bad[k]=(bad[k]||0)+1)>2)HERO_ERR.push(k+' '+(e&&e.message||e));else{(window.HERO_RETRY=window.HERO_RETRY||[]).push(k+' '+(e&&e.message||e));pool.concat(used).forEach(c=>c.width=c.height=0);pool=[];used=[];await new Promise(r=>setTimeout(r,300));wait.push([k,o,one])}}free();trim();pruneFinished()}busy=0}
/* blob 網址在有些網頁框裡會被擋，擋了就改用 data 網址 */
document.addEventListener('error',e=>{const t=e.target,h=t&&t.getAttribute&&t.getAttribute('href');if(!h||!h.startsWith('blob:'))return;const k=Object.keys(raw).find(k=>done[k]===h);if(!k)return;const f=new FileReader();f.onload=()=>{done[k]=f.result;document.querySelectorAll('image').forEach(i=>{if(i.getAttribute('href')===h)i.setAttribute('href',f.result)});probe(f.result);HERO_ERR.push('blob 被擋，改用 data')};f.readAsDataURL(raw[k])},true);
/* 只露臉的只疊一格，省時間 */
const ask=(o,one)=>{let k=keyOf(o);if(one&&!done[k])k+='_b';if(!seen[k]){seen[k]=1;if(k.endsWith('_b'))wait.unshift([k,o,1]);else{wait.push([k,o]);const b=k+'_b';if(!seen[b]){seen[b]=1;wait.unshift([b,o,1])}}setTimeout(pump)}return k};
/* 還沒疊好、或這支手機疊不起來的時候：直接用原圖放身體和頭（沒有武器和膚色），至少看得到人 */
let okImg=0;
function plain(o,dn){const B=D.B[o.bk],H=D.H[o.r+'-'+o.v],f=dn?(B.drawn?5:3):0,k=dn?2:0,w=H.w,big=o.r==='dwarf'&&o.v<3;let x=B.n[f*2],y=B.n[f*2+1],q='';if(o.sq){x=128+(x-128)*1.14;y=216+(y-216)*.76;q=' transform="translate(128 216) scale(1.14 .76) translate(-128 -216)"'}const hx=x+(dn?6:4)-H.c[k*2],hy=dn&&B.drawn?Math.floor(o.sq?216+(B.floor-216)*.76:B.floor)-1-CrownDrawnCostumeData.headBottom[o.r+'-'+o.v]:y+(big?4:6)-H.c[k*2+1]-(dn?14:0),hd=h=>`<svg x="${hx}" y="${hy}" width="${w}" height="${h}" viewBox="${k*w} 0 ${w} ${h}"><image href="${N_}h-${o.r}-${o.v}.webp${Q}" width="${w*6}" height="${w}"/></svg>`;
 const body=`<svg width="256" height="256" viewBox="${f%6*256} ${Math.floor(f/6)*256} 256 256"><image href="${N_}b-${o.bk}.webp${Q}" width="1536" height="1024"/></svg>`;
 const z=o.ct-1,hs=Math.max(.72,Math.min(1.37,H.t/47))*(o.r==='dwarf'?.96:1),dh=o.ct&&D.C[o.ct]?.drawnHat,hat=dh?`<g${dn?` transform="rotate(-22.918 ${hx+H.c[k*2]-8} ${hy+H.c[k*2+1]-H.t+5})"`:''}><svg x="${hx+H.c[k*2]-8-dh.ax*hs}" y="${hy+H.c[k*2+1]-H.t+5-dh.ay*hs}" width="${256*hs}" height="${256*hs}" viewBox="${dh.x} ${dh.y} 256 256"><image href="${N_}${dh.file}.webp${Q}" width="1536" height="1024"/></svg></g>` :'';
 const db=!dn&&typeof CrownDrawnCostumeData!=='undefined'&&CrownDrawnCostumeData.backs[o.k||({61:6,112:25})[o.co]],bs=o.r==='dwarf'?.8:1,back=db?`<svg x="${x-8-db.ax*bs}" y="${y+8-db.ay*bs}" width="${256*bs}" height="${256*bs}" viewBox="${db.x} ${db.y} 256 256"><image href="${N_}${db.file}.webp${Q}" width="1536" height="1024"/></svg>`:'';return back+hd(w)+`<g${q}>${body}</g>`+hd(dn||big?w:H.c[1]+2.5)+hat}
/* 確定疊好的圖這支手機讀得到，才拿掉備用的那層 */
const okU={},probe=u=>{if(okU[u])return;okU[u]=1;const i=new Image();i.onload=()=>{okImg=1;setTimeout(()=>document.querySelectorAll('svg.hero2').forEach(v=>{const f=v.querySelector('.n3f');if(f&&[...v.querySelectorAll('image')].some(e=>e.getAttribute('href')===u&&!f.contains(e)))f.remove()}),50)};i.onerror=()=>{delete okU[u]};i.src=u};
const old=hero;
const st=document.createElement('style');st.textContent=`svg.hero3{overflow:visible}.mrow:not(.npc)>svg.hero3,.mrow:not(.npc)>span>svg.hero3{scale:-1 1}.tm>span{position:relative;z-index:1}svg.hero3 image{image-rendering:auto}.n3i{animation:n3i 1.6s steps(2) infinite}.n3w{animation:n3w .7s steps(4) infinite}.n3a{animation:n3a .55s steps(4) 1 backwards,n3i 1.6s .55s steps(2) infinite}@keyframes n3i{to{transform:translateX(${-2*FW}px)}}@keyframes n3w{from{transform:translateX(${-2*FW}px)}to{transform:translateX(${-6*FW}px)}}@keyframes n3a{from{transform:translateX(${-7*FW}px)}to{transform:translateX(${-11*FW}px)}}.n3g{animation:n3g 2.4s ease-in-out infinite}@keyframes n3g{50%{opacity:.25}}@media (prefers-reduced-motion:reduce){.n3i,.n3w,.n3a,.n3g{animation:none}}`;document.head.append(st);
hero=function(job,look,cls,bust,act){const j=has(JOB,job)?job:'nv',l=cleanLk(look&&look.l!=null?look.l:look),dx=look&&look.l!=null?look.d|0:0;const cs=Math.floor(l%LK0/LB);if(cs&&!D.C[cs])return old(job,look,cls,bust,act);
 const o=spec(j,l,dx);if(!o)return old(job,look,cls,bust,act);const k=ask(o,bust),u=done[k],dn=/down/.test(act||''),at=/atk/.test(act||''),wk=/walk/.test(act||''),hd=D.H[o.r+'-'+o.v];
 const b1=!u&&done[k+'_b'],im=(c,s)=>`<image class="${b1?'':c}" ${u?`href="${u}"`:`data-hk="${k}" data-w="${FW*11}" data-c="${c}"${b1?` href="${b1}"`:''}`} width="${b1?FW:FW*11}" height="${FW}" preserveAspectRatio="none"${s?` style="${s}"`:''}/>`;
 if(bust){const nx=D.B[o.bk].n[0],ny=D.B[o.bk].n[1],y0=o.sq?216+(ny-216)*.76:ny,cxp=256-(nx-2);const s=104;return `<svg class="mon hero2 bust ${cls||''}" viewBox="0 0 ${s} ${s}" aria-hidden="true">${okImg&&u?'':`<g class="n3f" transform="translate(${256-(cxp-s/2)} ${-(y0-hd.t-20)}) scale(-1 1)">${plain(o)}</g>`}<image ${u?`href="${u}"`:`data-hk="${k}"`} x="${-(cxp-s/2)}" y="${-(y0-hd.t-20)}" width="${k.endsWith('_b')?256:256*11}" height="256" preserveAspectRatio="none"/></svg>`}
 const d=(act||'').match(/ d(\d)/),dl=d?`animation-delay:${d[1]*.12}s,${.55+d[1]*.12}s`:'';
 return `<svg class="mon hero2 hero3 ${cls||''}" viewBox="20 0 88 126" aria-hidden="true">${shadow(62,120,dn?34:22)}${o.co&&o.fx?`<ellipse class="n3g" cx="63" cy="119" rx="27" ry="6" fill="none" stroke="${D.C[o.co].pal[2]}" stroke-width="2"/>`:''}${o.t3?`<ellipse class="n3g" cx="63" cy="119" rx="31" ry="7" fill="none" stroke="${T3[o.j][1]}" stroke-width="2.5"/>`:''}<svg x="${OX}" y="${OY}" width="${FW}" height="${FW}" viewBox="0 0 ${FW} ${FW}">${okImg&&(u||b1)?'':`<g class="n3f" transform="translate(${FW} 0) scale(${-U} ${U})">${plain(o,dn)}</g>`}${dn?im('',`transform:translateX(${-6*FW}px)`):im(at?'n3a':wk?'n3w':'n3i',dl)}</svg>${cosFX(l,dx,act)}</svg>`};
window.HERO3={free,build,spec,D,keyOf,done,weaponScale};
if(typeof render==='function'&&typeof G!=='undefined')try{render()}catch(e){}
})();
