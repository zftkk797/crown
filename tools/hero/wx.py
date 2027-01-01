import re,json,subprocess
from PIL import Image,ImageDraw,ImageFont
import numpy as np
R='/home/user/zftkk797/crown/'; s=open(R+'index.html').read()
a=s.index('const ATL=Object.fromEntries(`')+len('const ATL=Object.fromEntries(`'); tx=s[a:s.index('`',a)]
ATL={}
print(s[s.index('`',a):s.index('`',a)+500])
for ln in tx.strip().split('\n'):
    f,w,h,its=ln.split(' ',3); 
    for i,n in enumerate(re.split('[ ,]+',its)): ATL[n]=(f,int(w),int(h),i*int(h))
LW=json.loads(re.search(r'const LW=(\[\[.*?\]\])',s).group(1))
if __name__=='__main__':
    print(len(ATL),ATL['w-16'],ATL['w-0'],ATL['t-0-0'],ATL['b-4-0'],ATL['s-1'])
    F=ImageFont.truetype('/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc',13)
    ids=[0,6,11,16,14,18,22,27,30,32,34,36,38,40,58,59]
    o=Image.new('RGB',(14*128,16*128),(120,135,150)); d=ImageDraw.Draw(o)
    for r,i in enumerate(ids):
        f,w,h,y=ATL[f'w-{i}']; im=Image.open(R+'i/'+f+'.webp').convert('RGBA').crop((0,y+128,min(w,14*128),y+256)); o.paste(im,(0,r*128),im); d.text((2,r*128+2),f'{i}{LW[i]} {w}x{h}',font=F,fill='yellow')
    o.save('w0.png')
