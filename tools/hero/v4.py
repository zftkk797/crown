# 第 4 版試疊：每顆頭照實際頭高縮到同一大小、每件衣服每格各自找脖子、脖子切面和手換成臉的膚色
import sys,os; sys.path.insert(0,'/tmp/scr')
import pickle,numpy as np
from scipy import ndimage as N
from PIL import Image,ImageDraw,ImageFont
from sprite import key
import fix
from meas import skinmask,m6
from v2 import neck as neck0,rs,MAP
B_='/tmp/new/'; HEAD=55
C,CHIN,COL=pickle.load(open('/tmp/scr/C.pkl','rb'))
# 站立格頭頂（頭髮本體，不含馬尾、翹髮、角、耳朵、光環）
TOP=dict(zip('人類-女1 人類-女2 人類-女3 天使-女1 天使-女2 天使-女3 暗精靈-女1 暗精靈-女2 暗精靈-女3 火精靈-女1 火精靈-女2 火精靈-女3 獸族-女1 獸族-女2 獸族-女3 龍裔-女1 龍裔-女2 龍裔-女3 人類-男1 人類-男2 人類-男3 天使-男1 天使-男2 天使-男3 暗精靈-男1 暗精靈-男2 暗精靈-男3 火精靈-男1 火精靈-男2 火精靈-男3 獸族-男1 獸族-男2 獸族-男3 龍裔-男1 龍裔-男2 龍裔-男3 矮人-女1 矮人-女2 矮人-女3 不死族-女1 不死族-女2 不死族-女3 不死族-男1 不死族-男2 不死族-男3 魔族-女1 魔族-女2 魔族-女3 魔族-男1 魔族-男2 魔族-男3 血族-女1 血族-女2 血族-女3 血族-男1 血族-男2 血族-男3'.split(),
 [64,59,50,52,58,55,61,51,50,61,59,53,54,66,54,62,51,60, 51,53,45,54,56,51,47,42,45,54,45,47,52,57,55,56,42,54, 114,85,80, 85,64,102,82,71,69, 108,90,72,70,107,92, 77,65,100,77,69,67]))
def chin(n,k):
    b,x=CHIN[n][k][:2]
    if n=='不死族-女1' and k in(0,1,3,5): return (165,166) if k in (0,5) else (161,167)
    if n in H_: # 舊頭：臉一定在這個範圍，只在裡面找
        r=fix.ref[m6[k]]; ey,ex=int(r[0]),int(r[1]); m=skinmask(C[n][k],COL[n]); w=np.zeros_like(m); w[ey-26:ey+9,ex-16:ex+22]=1; m&=w
        l,q=N.label(m)
        if q:
            sz=N.sum(m,l,range(1,q+1)); m=np.isin(l,[i+1 for i in range(q) if sz[i]>=max(25,sz.max()*.3)])
            rows=np.where(m.sum(1)>=4)[0]
            if len(rows): b=rows.max(); x=int(np.median(np.where(m[b-5:b+1])[1])); return b,x
        return ey-2,ex
    return b,x
H_={n for n in C if n[:2] in('人類','天使','獸族','龍裔') or '精靈' in n}
CH={n:[chin(n,k) for k in range(6)] for n in C}
for n in CH:
    if n not in H_ and n not in ('不死族-女1',):
        y,x=CH[n][0]
        for k in (1,3,5):
            a,b=CH[n][k]
            if abs(a-y)>14 or abs(b-x)>16: CH[n][k]=(y,x)
SK=np.array([252,212,168.]); DWARF={'矮人-男1':(.81,[(152,160),(152,160),(160,155),(152,150),(157,143),(152,150)]),'矮人-男2':(.67,[(168,160),(168,157),(178,150),(168,150),(178,156),(168,146)]),'矮人-男3':(.67,[(162,160),(162,157),(175,150),(162,150),(170,156),(162,146)])}
MUL={'獸族-女2':.9,'天使-女2':.93,'天使-女1':.95,'天使-女3':.97,'龍裔-女3':.95,'龍裔-女1':.95,'不死族-女1':.92,'不死族-女3':.93,'獸族-男2':.95,'矮人-女1':.74,'矮人-女2':.88,'矮人-女3':.88,'血族-女1':.95,'血族-女3':.95,'魔族-女2':.95}
for _g in '男女':
    _v={n:(C[n][0][...,3]>0)[:,max(0,CH[n][0][1]-60):].sum()*(MUL.get(n,1)/(CH[n][0][0]+2-TOP[n]))**2 for n in TOP if '-'+_g in n and n[:2]!='矮人'}
    _m=np.median(list(_v.values()))
    for n,a in _v.items(): MUL[n]=MUL.get(n,1)*float(np.clip((_m/a)**.3,.9,1.05))
_b={}
def L(n):
    if n not in _b: _b[n]=np.array(key(B_+n+'.png'))
    return _b[n]
def c6(a,i): r,q=divmod(i,6); return a[r*256:r*256+256,q*256:q*256+256].copy()
TB={g:[neck0(c6(L(g+'人類'),i)) for i in range(24)] for g in '男女'}
def neck(b,g,i,dw=False):
    # 以人類的位置為起點，在附近找這件衣服自己的脖子頂端
    ty,tx=neck0(b) if dw else TB[g][i]
    A=b[...,3]>0; w=A[ty-9:ty+12,tx-5:tx+6]; r=np.where(w.sum(1)>=5)[0]
    y=ty-9+r.min() if len(r) else ty
    if y<=ty-9: y=ty   # 碰到手或肩甲，不可信
    x=np.where(A[y+1:y+4,tx-14:tx+15].all(0))[0]
    return y,(tx-14+int(round((x.min()+x.max())/2)) if 5<len(x)<24 else tx)
REDOK=('人類','天使','盜賊','拳師','怪盜','血族','火精靈','影刺客')  # 本來就有紅領巾、紅衣的不動
# 米色、毛皮衣服：只准在「手的位置」換膚色。手的位置取自同姿勢、深色衣服的身體
STRICT=('大祭司','獵人','鍊金師','守護騎士','騎士','人類','天使','商人','龍裔','砲術師','弓手','魔族','鐵匠','牧師','血族','怪盜')
YI=('法師','弓手','火槍手','大法師','獵人','靈獸使','狙擊手','砲術師','吟遊詩人'); BING=('盜賊','影刺客','怪盜')
_hr={}
def handref(g,job,i):
    if i<16: r='影刺客'
    elif i<20: r='狙擊手' if job in YI else '影刺客'
    else: r='影刺客' if job in BING else '死靈術士'
    if job=='吟遊詩人' and i>=20: return None
    if (g,r,i) not in _hr:
        q=c6(L(g+r),i); p=q[...,:3].astype(float); a,b,c=p[...,0],p[...,1],p[...,2]; st=(a-c)/np.maximum(a,1); h=60*(b-c)/np.maximum(a-c,1)
        m=(q[...,3]>0)&(a>175)&(st>.15)&(st<.6)&(h>8)&(h<42); l,n=N.label(m,np.ones((3,3))); z=N.sum(m,l,range(1,n+1)); _hr[g,r,i]=np.isin(l,[k+1 for k in range(n) if z[k]>=25])
    return _hr[g,r,i]
def recolor(b,y,x,col,nm='',i=0):
    p=b[...,:3].astype(float); r,g,u=p[...,0],p[...,1],p[...,2]; A=b[...,3]>0; mx=np.maximum(r,1); sat=(r-u)/mx; hue=60*(g-u)/np.maximum(r-u,1)
    # 脖子切面的紅色 → 皮膚陰影
    Y,X=np.mgrid[:256,:256]; near=((abs(X-x)<=12)&(Y>=y-1)&(Y<=y+7) if nm[1:].replace('修','') in REDOK else (abs(X-x)<=16)&(Y>=y-2)&(Y<=y+13))
    red=A&near&(r>90)&(sat>.42)&(hue<(27 if nm[1:].replace('修','') in REDOK else 19))
    f=np.array(col)/SK; sh=np.clip(r/255,.55,.82)[...,None]*SK
    p=np.where(red[...,None],sh,p); r,g,u=p[...,0],p[...,1],p[...,2]; mx=np.maximum(r,1); sat=(r-u)/mx; hue=60*(g-u)/np.maximum(r-u,1)
    loose=A&(r>=g)&(g>=u)&(hue>5)&(hue<44)&(sat>.1)&(sat<.66)&(r>120)
    core=A&(r>205)&(sat>.29)&(sat<.52)&(hue>12)&(hue<39)       # 真正的膚色
    cloth=A&(r>205)&((sat<=.27)|(hue>=41))                      # 米色布料
    dn=lambda m:N.uniform_filter(m.astype(float),7)
    m=loose&(dn(core)>dn(cloth)*1.3)&(dn(core)>.12)
    l,q=N.label(m,np.ones((3,3))); keep=np.zeros_like(m)
    if q:
        z=N.sum(m,l,range(1,q+1)); t=N.sum(core,l,range(1,q+1)); keep=np.isin(l,[i+1 for i in range(q) if t[i]>=9 and t[i]>z[i]*.25])
    job=nm[1:].replace('修',''); hr=handref(nm[0],job,i) if '矮' not in nm else None
    Yy,Xx=np.mgrid[:256,:256]
    if hr is not None:
        if (job in STRICT and nm!='女商人') or nm=='男拳師':
            ok=N.binary_dilation(hr,iterations=5)|((abs(Xx-x)<=13)&(abs(Yy-y)<=12))
            if nm[0]=='女' and i!=3 and job not in('大祭司','守護騎士'): ok|=Yy>=168
            keep&=ok
        if job!='怪盜': keep|=loose&N.binary_dilation(hr,iterations=1)&N.binary_dilation(core,iterations=3)&(sat>.2)   # 手補滿，不要一塊一塊
    if hr is not None: keep|=A&N.binary_dilation(keep)&N.binary_dilation(hr,iterations=3)&(hue>4)&(hue<46)&(sat>.3)&(sat<.85)&(r>70)&(r>=g)&(g>=u)
    keep|=red
    global LASTKEEP; LASTKEEP=keep
    if np.abs(f-1).max()>.12: p=np.where(keep[...,None],np.clip((p@np.array([.3,.6,.1])/(SK@np.array([.3,.6,.1])))[...,None]*np.array(col),0,255),p)
    b[...,:3]=p.astype('uint8'); return b
def go(n,body,i,mp=MAP,T=None):
    g=n.split('-')[1][0]; k=mp[i]; dw=n in DWARF; b=c6(L(body),i); y,x=neck(b,g,i,dw)
    s,(cy,cx)=(DWARF[n][0],DWARF[n][1][k]) if dw else ((T or HEAD)*MUL.get(n,1)/(CH[n][0][0]+2-TOP[n]),CH[n][k])
    h=C[n][k]; b=recolor(b,y,x,COL[n],body,i); W=256; w=round(256*s); hh=np.zeros((400,400,4),'uint8'); im=np.array(rs(Image.fromarray(h),w,w))
    if k==2:  # 倒地：頭貼地
        low=np.where(im[...,3].any(1))[0].max(); gy=np.where(b[...,3].any(1))[0].max()+(-1 if not dw else 0); oy=gy-low; ox=round(x+6-cx*s)
    else: oy=round(y+(4 if dw else 6)-cy*s); ox=round(x+(4 if not dw else 4)-cx*s)
    P=lambda a:np.array(_paste(a,ox,oy)); hd=P(im); HA=hd[...,3]>0; BA=b[...,3]>0
    Y,X=np.mgrid[:256,:256]; c_y,c_x=oy+cy*s,ox+cx*s
    if k==2 or dw: fr=HA
    else:
        fr=HA&(((Y<=c_y+2.5)&(X>=c_x-24))|(X>=c_x+9))
        if i in(10,11,13,21):
            hand=BA&(Y<y+3)&(abs(X-x)>11); face=np.array(_paste_mask(skinmask(h,COL[n]),s,ox,oy)); fr&=~(hand&~face)
    o=hd.copy(); o[BA]=b[BA]; o[fr]=hd[fr]; return Image.fromarray(o)
def _paste(a,ox,oy): W=Image.new('RGBA',(256,256)); W.paste(Image.fromarray(a),(ox,oy)); return W
def _paste_mask(m,s,ox,oy):
    w=round(256*s); q=Image.fromarray((m*255).astype('uint8')).resize((w,w),0); W=Image.new('L',(256,256)); W.paste(q,(ox,oy)); return np.array(W)>0
