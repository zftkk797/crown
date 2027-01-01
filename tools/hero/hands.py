from v4 import *
F=ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',14)
o=Image.new('RGB',(12*190,8*190),(120,135,120)); d=ImageDraw.Draw(o)
T={}
for gi,g in enumerate('男女'):
    for t in range(32):
        i=t if t<24 else t-8
        src=(g+('影刺客' if i<16 else '狙擊手')) if t<20 else (g+'死靈術士' if t<24 else g+'影刺客' if t<28 else g+'吟遊詩人')
        # 0-15 影刺客；16-19 狙擊手射擊；20-23 死靈施法；24-27 影刺客突刺(16-19)；28-31 吟遊彈琴(20-23)
        i=t if t<24 else 16+t-24 if t<28 else 20+t-28
        b=c6(L(src),i)
        p=b[...,:3].astype(float); r,q,u=p[...,0],p[...,1],p[...,2]; st=(r-u)/np.maximum(r,1); h=60*(q-u)/np.maximum(r-u,1)
        m=(b[...,3]>0)&(r>175)&(st>.15)&(st<.6)&(h>8)&(h<42); l,n=N.label(N.binary_closing(m),np.ones((3,3))); y0,x0=neck(b,g,i)
        C_=[(int(np.mean(np.where(l==k)[1])),int(np.mean(np.where(l==k)[0])),int((l==k).sum())) for k in range(1,n+1) if (l==k).sum()>=28]
        C_=[c for c in C_ if abs(c[0]-x0)>7 or abs(c[1]-y0)>12]; T[g,t]=C_
        X,Y=t%12*190,(gi*3+t//12)*190 if 0 else (gi*3+t//12)*190
        if Y+190>o.height: 
            n2=Image.new('RGB',(o.width,Y+190),(120,135,120)); n2.paste(o,(0,0)); o=n2; d=ImageDraw.Draw(o)
        im=Image.fromarray(b).crop((33,40,223,230)); o.paste(im,(X,Y),im); d.text((X+2,Y+2),f'{g}{t}',font=F,fill='white')
        for k,(x,y,a) in enumerate(C_): d.text((X+x-33+6,Y+y-40-6),str(k),font=F,fill=(255,0,255)); d.rectangle([X+x-34,Y+y-41,X+x-32,Y+y-39],fill=(0,0,255))
print({f'{k[0]}{k[1]}':v for k,v in T.items()}); o.save('hands.png'); print(o.size)
