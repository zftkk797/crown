# 量每顆頭：每格下巴位置（自動找臉的膚色）＋站立格畫尺規給人看
import pickle,sys; sys.path.insert(0,'/tmp/scr')
import numpy as np
from scipy import ndimage as N
from sprite import key
from PIL import Image,ImageDraw,ImageFont
F=ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',15)
K=pickle.load(open('K.pkl','rb')); H,_=pickle.load(open('H.pkl','rb'))
m6={0:0,1:2,2:3,3:9,4:10,5:9}
def c4(a,i): r,q=divmod(i,4); return a[r*256:r*256+256,q*256:q*256+256]
C={}
for n in H: C[n]=[c4(H[n],m6[k]) for k in range(6)]
NM={1:['矮人-女1','矮人-女2','矮人-女3','矮人-男1'],2:['矮人-男2','矮人-男3','不死族-女1','不死族-女2'],3:['不死族-女3','不死族-男1','不死族-男2','不死族-男3'],4:['魔族-女1','魔族-女2','魔族-女3','魔族-男1'],5:['魔族-男2','魔族-男3','血族-女1','血族-女2'],6:['血族-女3','血族-男1','血族-男2','血族-男3']}
SD={'矮人-女1':(130,152),'矮人-女2':(132,133),'矮人-女3':(130,132),'矮人-男1':(128,118),'矮人-男2':(125,125),'矮人-男3':(135,105),'不死族-女1':(135,145),'不死族-女2':(125,140),'不死族-女3':(130,160),'不死族-男1':(135,155),'不死族-男2':(135,150),'不死族-男3':(135,145),'魔族-女1':(135,170),'魔族-女2':(135,157),'魔族-女3':(145,150),'魔族-男1':(140,148),'魔族-男2':(135,175),'魔族-男3':(125,165),'血族-女1':(135,145),'血族-女2':(135,145),'血族-女3':(135,165),'血族-男1':(130,145),'血族-男2':(135,140),'血族-男3':(140,145)}
for s in NM:
    A=np.array(key(f'/tmp/new/頭{s}.png'))
    for r,n in enumerate(NM[s]): C[n]=[A[r*256:r*256+256,k*256:k*256+256] for k in range(6)]
REFX,REFY=None,None
import fix
def skinmask(c,col):
    p=c[...,:3].astype(float); L=p.sum(2); a=c[...,3]>0; q=p/np.maximum(L,1)[...,None]
    return a&(np.abs(q-col/col.sum()).sum(2)<.075)&(L>col.sum()*.62)&(L<col.sum()*1.2)
CHIN={};COL={}
for n in C:
    c=C[n][0]
    if n in SD: x,y=SD[n][0]+28,SD[n][1]+5
    else: y,x=fix.ref[0][0]-12,fix.ref[0][1]-2
    y,x=int(y),int(x); p=c[y-5:y+6,x-5:x+6]; p=p[p[...,3]>0][:,:3].astype(float); L=p.sum(1); col=np.median(p[L>=np.median(L)],0); COL[n]=col; out=[]
    for k in range(6):
        m=skinmask(C[n][k],col); l,q=N.label(N.binary_closing(m,iterations=1)); sz=N.sum(m,l,range(1,q+1))
        if q==0: out.append((0,0,0,0)); continue
        w=l==1+int(np.argmax(sz)); 
        rows=np.where(w.sum(1)>=5)[0]; b=rows.max(); xs=np.where(w[b-5:b+1])[1]; ys,xx=np.where(w)
        out.append((int(b),int(np.median(xs)),int(ys.min()),int(sz.max())))
    CHIN[n]=out
pickle.dump((C,CHIN,COL),open('C.pkl','wb'))
if __name__=='__main__':
    ns=list(C)
    for part in range(5):
        o=Image.new('RGB',(6*300,2*330),(120,135,120)); d=ImageDraw.Draw(o)
        for t,n in enumerate(ns[part*12:part*12+12]):
            X,Y=t%6*300,t//6*330; c=Image.fromarray(C[n][0]).crop((56,40,206,205)).resize((300,330),0); o.paste(c,(X,Y),c)
            for v in range(40,205,10): d.line([X,Y+(v-40)*2,X+(300 if v%50==0 else 12),Y+(v-40)*2],fill=(255,255,255) if v%50==0 else (0,0,0))
            b,x,_,_2=CHIN[n][0]; d.line([X+(x-56)*2-12,Y+(b-40)*2,X+(x-56)*2+12,Y+(b-40)*2],fill=(255,0,0),width=2); d.text((X+16,Y+2),f'{n} 下巴{b}',font=F,fill=(255,255,0))
        o.save(f'm{part}.png')
    o=Image.new('RGB',(12*150,10*150),(120,135,120)); 
    o=Image.new('RGB',(10*180,36*0+18*150),(120,135,120)); d=ImageDraw.Draw(o)
    # 其他 4 格（受傷、倒地、出招、衝）
    t=0
    pages=[Image.new('RGB',(12*150,10*150),(120,135,120)) for _ in range(2)]; ds=[ImageDraw.Draw(p) for p in pages]
    for i,n in enumerate(ns):
        for kk,k in enumerate((1,2,3,4)):
            pg=i//30; j=i%30; X=(j%3*4+kk)*150; Y=j//3*150; c=Image.fromarray(C[n][k]).crop((50,60,200,210)); pages[pg].paste(c,(X,Y),c)
            b,x,_,_2=CHIN[n][k]; dd=ds[pg]; dd.line([X+x-50-9,Y+b-60,X+x-50+9,Y+b-60],fill=(255,0,0)); dd.line([X+x-50,Y+b-65,X+x-50,Y+b-55],fill=(255,0,0))
            if kk==0: dd.text((X+2,Y),n,font=F,fill=(255,255,0))
    pages[0].save('mk0.png'); pages[1].save('mk1.png')
