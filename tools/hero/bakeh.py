# 把 GPT 的圖做成遊戲用的檔：身體（皮膚像素 alpha=254 當記號）、頭（臉 alpha=254）、武器和配件圖集、位置表
from v4 import *
import v4,json,re,sys,colorsys
sys.path.insert(0,'/tmp/scr'); from wx import ATL,LW
import os;OUT=os.environ['BO']; os.makedirs(OUT,exist_ok=True); G='/home/user/zftkk797/crown/i/'
RK=dict(zip(['salt','horn','fin','moss','ember','tail','dwarf','undead','demon','vamp'],['人類','龍裔','天使','暗精靈','火精靈','獸族','矮人','不死族','魔族','血族']))
JB=dict(sw='戰士',mg='法師',ar='弓手',ac='牧師',th='盜賊',mc='商人',sm='召喚師',gn='火槍手',kn='騎士',cr='守護騎士',wz='大法師',sa='符文師',hu='獵人',ba='吟遊詩人',pr='大祭司',mo='拳師',rg='怪盜',bs='鐵匠',al='鍊金師',bt='靈獸使',nc='死靈術士',dr='德魯伊',sn='狙擊手',bm='砲術師')
JB['as']='影刺客'
from act import kind
B={}; 
def save(a,n): Image.fromarray(a).save(OUT+n+'.webp',lossless=True,exact=False,quality=90,method=4)
part=sys.argv[1] if len(sys.argv)>1 else 'all'
def body(k,n):
    im=L(n); out=np.zeros((1024,1536,4),'uint8'); nk=[]
    for i in range(24):
        b=c6(im,i); y,x=neck(b,n[0],i,'矮' in n); q=recolor(b.copy(),y,x,(1,1,1) if 0 else tuple(SK),n,i); keep=v4.LASTKEEP
        q[...,3]=np.where(q[...,3]>0,255,0); q[...,3][keep&(q[...,3]>0)]=254; q[q[...,3]==0]=0
        r,c=divmod(i,6); out[r*256:r*256+256,c*256:c*256+256]=q; nk+=[int(x),int(y)]
    # 髖部：腳底往上 40%～50% 的身體中心
    save(out,'b-'+k); B[k]=dict(n=nk,k=dict(zip('甲乙丙丁','abcd'))[kind(n)])
if part=='new':
    B.update(json.load(open('/tmp/scr/B.json')))
    for k,n in {'dwarf-f':'女矮人','mg-f':'女法師','mc-f':'女商人','cr-f':'女守護騎士','pr-f':'女大祭司','bt-f':'女靈獸使'}.items(): body(k,n)
    json.dump(B,open('/tmp/scr/B.json','w'))
if part in('all','body'):
    for g,G_ in (('m','男'),('f','女')):
        for r,n in RK.items():
            f=G_+n.replace('不死族','不死')
            if r=='dwarf': f='男矮人'
            if r in('salt','fin') and g=='f': f+='修'
            if r=='dwarf' and g=='f': f='女矮人'
            body(r+'-'+g,f)
        for j,n in JB.items():
            if os.path.exists(B_+G_+n+'.png'): body(j+'-'+g,G_+n)
            else: print('缺',G_+n)
    json.dump(B,open('/tmp/scr/B.json','w'))
if part in('all','head'):
    hd={}
    # 天使-男1 補光環：從男3 借
    for k in range(6):
        s3=C['天使-男3'][k]; p=s3.astype(int); gold=(p[...,3]>0)&(p[...,0]>p[...,2]+45)&(p[...,1]>p[...,2]+15); 
        cy3,cx3=CH['天使-男3'][k]; Y,X=np.mgrid[:256,:256]; top=cy3-(CH['天使-男3'][0][0]-TOP['天使-男3'])
        l,q=N.label((p[...,3]>0)&(Y<top+9)&(gold|(p[...,:3].sum(2)<150)),np.ones((3,3)))
        if q:
            z=N.sum(gold,l,range(1,q+1)); m=l==1+int(np.argmax(z)); m&=(Y<top+4)|gold
            dy=CH['天使-男1'][k][0]-cy3-3; dx=CH['天使-男1'][k][1]-cx3; ys,xs=np.where(m); a=C['天使-男1'][k]
            for y,x in zip(ys,xs):
                yy,xx=y+dy,x+dx
                if 0<=yy<256 and 0<=xx<256: a[yy,xx]=s3[y,x]
            print('halo',k,m.sum())
    for r,n in RK.items():
        for v in range(6):
            nm=f"{n}-{'男' if v<3 else '女'}{v%3+1}"; dw=nm in DWARF
            s=DWARF[nm][0] if dw else HEAD*MUL.get(nm,1)/(CH[nm][0][0]+2-TOP[nm]); s*=float(os.environ['HK']); w=round(256*s); o=np.zeros((w,w*6,4),'uint8'); ch=[]; 
            for k in range(6):
                h=C[nm][k]; im=np.array(rs(Image.fromarray(h),w,w)); cy,cx=DWARF[nm][1][k] if dw else CH[nm][k]
                fm=np.array(Image.fromarray((skinmask(h,COL[nm])*255).astype('uint8')).resize((w,w),0))>0
                im[...,3]=np.where(im[...,3]>0,255,0); im[...,3][fm&(im[...,3]>0)]=254; o[:,k*w:k*w+w]=im; ch+=[round(cx*s,1),round(cy*s,1)]
            save(o,f'h-{r}-{v}')
            # 髮色：非皮膚、最上面那一帶的中位色
            b=C[nm][0]; t=(CH[nm][0][0]-(TOP.get(nm) or CH[nm][0][0]-90)); p=b[max(0,CH[nm][0][0]-t):CH[nm][0][0]-int(t*.45)]; p=p[(p[...,3]>0)&(p[...,:3].astype(int).sum(2)>170)][:,:3]
            hd[f'{r}-{v}']=dict(w=w,c=ch,s=[int(x) for x in COL[nm]],h=[int(x) for x in np.median(p,0)],t=round((CH[nm][0][0]-TOP[nm])*s,1) if nm in TOP else 72*float(os.environ['HK']))
    json.dump(hd,open(''+os.environ['BO']+'HD.json','w'))
