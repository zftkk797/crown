import json,math,re,sys; sys.path.insert(0,'/tmp/scr')
import numpy as np
from PIL import Image
from scipy import ndimage as N
from wx import ATL,LW,R,s
from sprite import key
OUT='/mnt/project-files/crown/test-build/n/'; _c={}
def sheet(f):
    if f not in _c:
        if len(_c)>6: _c.clear()
        _c[f]=Image.open(R+'i/'+f+'.webp').convert('RGBA')
    return _c[f]
def frame(name,fr,row,h=128,w=128):
    if name not in ATL: return None
    f,W,Hh,y=ATL[name]; return np.array(sheet(f).crop((fr*128,y+row,fr*128+w,y+row+h)))
def trim(a):
    m=a[...,3]>60
    if not m.any(): return None
    ys,xs=np.where(m); a=a.copy(); a[~m]=0; a[...,3][m]=255; return a[ys.min():ys.max()+1,xs.min():xs.max()+1],xs.min(),ys.min()
def pack(items,fn,W=1024):
    x=y=rh=0; pos={}
    for k,a in sorted(items.items(),key=lambda t:-t[1].shape[0]):
        h,w=a.shape[:2]
        if x+w+1>W: x=0; y+=rh+1; rh=0
        pos[k]=(x,y,w,h); x+=w+1; rh=max(rh,h)
    o=np.zeros((y+rh,W,4),'uint8')
    for k,a in items.items(): X,Y,w,h=pos[k]; o[Y:Y+h,X:X+w]=a
    Image.fromarray(o).save(OUT+fn+'.webp',lossless=True,quality=95); print(fn,len(items),o.shape); return pos
# 武器
it={};meta={}
for i,(n,ty) in enumerate(LW):
    fr,mir=(7,0) if ty=='弓' else (7,1) if ty=='銃' else (6,0) if ty=='琴' else (0,1)
    a=frame(f'w-{i}',fr,128)
    if a is None: print('no',i,n); continue
    if ty in('腕刃','拳套'):
        l,q=N.label(a[...,3]>60,np.ones((3,3)))
        if q>1: # 只留左邊那隻手的
            cx=[np.where(l==k)[1].mean() for k in range(1,q+1)]; k0=min(cx); a[...,3][~np.isin(l,[k+1 for k in range(q) if cx[k]<k0+17])]=0
    t=trim(a)
    if t is None: print('empty',i,n); continue
    c=t[0]; c=c[:,::-1].copy() if mir else c; ys,xs=np.where(c[...,3]>0); mx,my=xs.mean(),ys.mean(); cov=np.cov(np.vstack([xs,ys])); w_,v=np.linalg.eigh(cov); ax=v[:,1]
    if ty=='弓':
        if ax[1]>0: ax=-ax
        dv=math.degrees(math.atan2(-ax[1],ax[0]))-90
        if abs(dv)>14:
            print('bow',i,n,round(dv)); im=Image.fromarray(c); im=im.resize((im.width*4,im.height*4),Image.NEAREST).rotate(-dv,Image.NEAREST,expand=True); c=trim(np.array(im.resize((im.width//4,im.height//4),Image.NEAREST)))[0]; it[i]=c; ys,xs=np.where(c[...,3]>0)
    if ty=='銃': ang=0.
    elif ty in('弓','書','拳套','琴'): ang=0.
    else:
        if ax[1]>0 or (abs(ax[1])<.2 and ax[0]<0): ax=-ax   # 朝上為前端
        ang=math.degrees(math.atan2(-ax[1],ax[0]))
    pr=(xs-mx)*ax[0]+(ys-my)*ax[1]; lo,hi=pr.min(),pr.max(); L=hi-lo
    fr_={'匕':.14,'劍':.12,'巨劍':.12,'矛':.36,'杖':.42,'鈍':.16,'斧':.2,'通':.3,'腕刃':.3}.get(ty)
    if fr_: gx,gy=mx+ax[0]*(lo+L*fr_),my+ax[1]*(lo+L*fr_)
    elif ty=='銃': gx,gy=c.shape[1]*.28,c.shape[0]*.6
    elif ty=='弓': m=ys.mean(); gx,gy=xs[abs(ys-m)<3].max()-1,m
    else: gx,gy=c.shape[1]/2,c.shape[0]/2
    it[i]=c; meta[i]=[round(gx,1),round(gy,1),round(ang,1)]
p=pack(it,'w'); W_={i:list(map(int,p[i]))+meta[i]+[LW[i][1]] for i in it}
# 頭飾 72 高，女生第一列；背飾 128；盾
it={};m2={}
LT=json.loads(re.search(r'LT=(\[.*?\])',s).group(1)); LBK=json.loads(re.search(r'LBK=(\[.*?\])',s).group(1)); LS=json.loads(re.search(r'LS=(\[.*?\])',s).group(1))
def grab(L,pre,suf,row,h,fn):
    it={};off={}
    for i in range(len(L)):
        a=frame(f'{pre}-{i}{suf}',0,row,h)
        if a is None: continue
        t=trim(a[:,::-1])
        if t: it[i]=t[0]; off[i]=[int(t[1]),int(t[2])]
    q=pack(it,fn); return {i:list(map(int,q[i]))+off[i] for i in it}
T_=grab(LT,'t','-0',216,72,'t'); K_=grab(LBK,'b','-0',128,128,'k'); S_=grab(LS,'s','',128,128,'s')
# 尾巴、翅膀
t=key('/tmp/new/尾巴.png'); Image.fromarray(t).resize((512,768),Image.BOX).save(OUT+'tail.webp',lossless=True); w=key('/tmp/art/wing.png'); Image.fromarray(w).save(OUT+'wing.webp',lossless=True)
json.dump(dict(W=W_,T=T_,K=K_,S=S_),open('/tmp/scr/ACC.json','w'),default=float)
