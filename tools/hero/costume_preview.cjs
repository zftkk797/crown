/* Offline reproduction of the custom outfit layer using the real body / head assets. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),A=require('../../costume-art.js');
const {createCanvas,loadImage}=require('@napi-rs/canvas'),sharp=require('sharp');
const root=path.resolve(__dirname,'../..'),B=require('./B.json'),P=require('./HIP.json'),HD=require('./HD.json');
const hands={f:[121,160,150,158],m:[115,161,161,158]};
const cache={};const img=key=>cache[key]||(cache[key]=loadImage(path.join(root,'n',key+'.webp')));
const newC=()=>createCanvas(256,256);
async function render(id,sex,full=true){const c=A.list[id],bk=c[sex]+'-'+sex,body=await img('b-'+bk),bd=B[bk],base=B['salt-'+sex],f=0,[nx,ny]=bd.n.slice(0,2),dx=nx-base.n[0],dy=ny-base.n[1],h=hands[sex],hh=[[h[0]+dx,h[1]+dy],[h[2]+dx,h[3]+dy]];
 const cv=newC(),g=cv.getContext('2d');g.drawImage(body,0,0,256,256,0,0,256,256);let d=g.getImageData(0,0,256,256);A.body(d,c,sex,'stand',0,nx,ny,P[sex][0]+dx,P[sex][1]+dy,hh,newC);g.putImageData(d,0,0);
 if([61,112].includes(id)){const w=newC(),wg=w.getContext('2d'),im=await img('wing');wg.drawImage(im,256,0,256,256,nx-2-129*.92,ny+18-104*.92,256*.92,256*.92);wg.putImageData(A.tintWing(wg.getImageData(0,0,256,256),id),0,0);g.globalCompositeOperation='destination-over';g.drawImage(w,0,0);g.globalCompositeOperation='source-over'}
 if(!full)return cv;
 const key='salt-'+(sex==='f'?3:0),head=await img('h-'+key),hd=HD[key],cX=nx+4,cY=ny+6;
 const out=newC(),z=out.getContext('2d');z.drawImage(head,0,0,hd.w,hd.w,cX-hd.c[0],cY-hd.c[1],hd.w,hd.w);z.drawImage(cv,0,0);z.drawImage(head,0,0,hd.w,Math.min(hd.w,hd.c[1]+2),cX-hd.c[0],cY-hd.c[1],hd.w,Math.min(hd.w,hd.c[1]+2));A.hat(z,c,cX,cY,hd.t,'stand',false);
 return out
}
async function sheet(ids,file){const w=170,h=220,out=createCanvas(w*6,h*Math.ceil(ids.length/6)),g=out.getContext('2d');g.fillStyle='#263142';g.fillRect(0,0,out.width,out.height);for(let i=0;i<ids.length;i++){const id=ids[i],c=A.list[id],x=i%6*w,y=Math.floor(i/6)*h;g.fillStyle='#e8e3dc';g.font='bold 12px sans-serif';g.fillText(id+'  '+c.style,x+8,y+16);for(const [j,sex] of ['f','m'].entries()){const a=await render(id,sex);g.drawImage(a,60,15,146,210,x+j*78,y+20,78,190)}}fs.writeFileSync(file,out.toBuffer('image/png'))}
async function bake(){const dir=path.join(root,'n');for(let group=0;group<4;group++){const out=createCanvas(1536,2560),g=out.getContext('2d');for(let i=0;i<30;i++)for(const [j,sex] of ['f','m'].entries()){const a=await render(group*30+i+1,sex,false),k=i*2+j;g.drawImage(a,k%6*256,Math.floor(k/6)*256)}await sharp(out.toBuffer('image/png')).webp({lossless:true,effort:5}).toFile(path.join(dir,'costume-stand-'+(group+1)+'.webp'))}
 const hats=createCanvas(960,1152),g=hats.getContext('2d');for(let i=0;i<120;i++){g.save();g.translate(i%10*96+48,Math.floor(i/10)*96+52);A.drawHat(g,A.list[i+1]);g.restore()}await sharp(hats.toBuffer('image/png')).webp({lossless:true,effort:5}).toFile(path.join(dir,'costume-hats.webp'));console.log('Baked 240 stand bodies and 120 headwear fallbacks.')}
async function main(){for(const c of Object.values(A.list))for(const s of ['f','m'])assert(B[c[s]+'-'+s],c.id+' '+s);
const ids=[1,2,7,8,12,14,18,20,25,27,29,30,31,32,33,34,35,41,45,49,50,56,61,66];await sheet(ids,'/tmp/costume-preview-first.png');
for(let i=0;i<4;i++)await sheet(Array.from({length:30},(_,j)=>i*30+j+1),'/tmp/costume-preview-'+(i+1)+'.png');
console.log('Rendered both sexes for all costumes; original base assets validated.');if(process.argv.includes('--bake'))await bake();
}
if(require.main===module)main().catch(e=>{console.error(e);process.exit(1)});
module.exports={render,sheet};
