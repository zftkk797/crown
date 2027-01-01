from v4 import *; import json
o={}
for g,G_ in (('m','男'),('f','女')):
    H_=[]
    for t in range(32):
        src,i=(('影刺客' if t<16 else '狙擊手' if t<20 else '鐵匠'),t) if t<24 else ('影刺客',t-8) if t<28 else ('吟遊詩人',t-8)
        b=c6(L(G_+src),i); y,x=neck(b,G_,i); gy=np.where(b[...,3].any(1))[0].max(); yy=int(y+(gy-y)*.52); xs=np.where(b[yy-3:yy+4,:,3]>0)[1]; H_+=[int(np.percentile(xs,30)),yy]
    o[g]=H_
json.dump(o,open('HIP.json','w')); print(o)
for g in '男女':
    print(g,[ (lambda m,l:[(int(np.where(l==k)[1].mean()),int(np.where(l==k)[0].mean()),int((l==k).sum())) for k in range(1,l.max()+1) if (l==k).sum()>40])(None,N.label(handref(g,'影刺客',i),np.ones((3,3)))[0]) for i in range(20,24)])
