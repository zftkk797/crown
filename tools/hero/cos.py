# 時裝換色表：拿哪個職業或種族的身體、每種顏色換成什麼。產生 COS.json，再跑 mk.py。
# 類別：K 黑灰 W 白 R 紅粉 O 橘棕 Y 金黃 G 綠 C 青 B 藍 P 紫；a|b 前面給女生、後面給男生
import json,os,numpy as np
from PIL import Image
H=os.path.dirname(os.path.abspath(__file__))+'/'
T='''1 gn O:b02430 G:3a3038
2 rg K:2c3478 R:e8e4f4 G:2c3478 O:d0b050
3 horn B:4a90c8 G:c8dcec O:7fb0d8 K:e8f0f8
5 vamp R:e07a1c K:3a2850 W:e8a040 P:3a2850
8 cr WKGC:42424e YOR:c8202c
9 sa GCB:2c4478 O:c0392c Y:e0b040
10 pr OY:e0b850 WK:f4f2ee B:4a78c8
11 gn O:a06a34 G:4a4038
13 rg R:5a6478 G:2c2c38 K:2c2c38
15 sn KBPC:d02830 G:f0ebe0
16 pr WK:f0dcb0 OY:d87a2c
17 bs G:d8b88a
18 sm PR:7a50d8 G:f0ecf8 O:e8b840
19 nc G:e0dccc K:3a3a44
20 pr WK:bfe6f8 OY:4aa0dc
22 mo RO:f0ebe0 G:2c4a90
25 kn KG:2f5fc0
26 cr WKGC:e0a02c YOR:a03018
34 vamp
35 vamp R:7a30a0
36 cr WKGC:3f9a50 YOR:e0b840
37 cr WKGC:f0f0f4
38 cr WKGC:3c3844 YOR:a01838
39 sw RO:b87830 KW:c89048
40 horn B:6a8cb0 G:4a6484 O:8aa8c4 K:c8d4e0
45 as K:3a3444 R:e07a98 O:e07a98
49 as K:2c3a66 W:4a5a90 RO:4a78c8
52 sn
55 gn O:9a5a2c G:c0a070
57 mc OR:2fa060 G:4a4038 W:f0ebe0
60 mc OR:3a6cb0 G:4a4a58 W:e8e4d8
61 nc G:6a3ab0 K:2c2638 W:8a5ad0
62 gn O:3c3a38 G:5a4030 Y:8a6a30
64 nc GY:5a3a80
65 undead CB:3a8a80 K:3a6a68 G:28403c
68 rg R:2c3c90 G:22222c
71 salt G:3f68a8 R:d02830
76 gn O:c89a5c G:4a4038
77 bt G:4a3a30 R:8a3028 O:7a4a30 B:e0d8c0
79 ba RP:d02830 G:26262e
81 gn O:34445a G:3a3a34 Y:c06030
84 salt O:c0a050 G:6a7048 R:6a9a40
85 salt O:4a78a8 G:40586c R:d02830
87 horn B:4a78b0 G:5a6478 O:e8ecf0 K:d8e0e8
88 al G:7a8a50 W:b89460
90 mc OR:8a5028 G:c0a878 W:f08030
91 bs G:e8ecec O:8a5438 K:4a5860
94 undead CB:f09030 K:2a2c40 G:4a4878
95 dr G:e8d498 O:7a6a48
96 sn KBP:1f4a68 G:1f4a68
97 pr OY:1f9aa0
98 moss PK:3a3048 OY:d03028
100 bs G:8a4a28 O:9a5430 K:f08030
101 sn KBP:2c4a88 G:f0ebe0
103 kn GK:dce4f0 O:e8b840
104 dr G:2f7a68 O:3f8a78
105 sa GCB:3a3aa0 O:e0b040
106 dr G:4f9a3c O:2c5a34
107 pr WK:38bcc0 OY:f07088
108 hu
109 rg K:7a3040 R:c07830 G:4a2c30
111 kn KG:2f5fc0 B:c8202c
112 cr WKGC:34388c YOR:f0c830
113 pr WK:34326a
114 cr WKGC:9cdcf6 YOR:3a86d0
115 pr WK:3a3844 OY:e4e0ec
116 pr WK:f0f6fa OY:3a9ac8
118 pr WK:f0e2bc OY:8a5a24
120 pr WK:fdfaf0 OY:f0c040'''
def cls(a):
    f=a[...,:3].astype(int);r,g,b=f[...,0],f[...,1],f[...,2];mx=f.max(-1);mn=f.min(-1);c=mx-mn
    with np.errstate(all='ignore'): h=np.where(mx==r,((g-b)/c)%6,np.where(mx==g,(b-r)/c+2,(r-g)/c+4))*60
    s=c/np.maximum(mx,1);o=np.full(h.shape,'K');q=~((s<.2)|(c<16))
    for n,lo,hi in [('R',330,361),('R',0,14),('O',14,38),('Y',38,56),('G',56,160),('C',160,200),('B',200,250),('P',250,330)]:o[q&(h>=lo)&(h<hi)]=n
    w=((o=='O')|(o=='Y'))&(s<.42);o[w]='K';o[(~q|w)&(mx>=125)]='W';return o
hx=lambda s:[int(s[i:i+2],16) for i in(0,2,4)]
if __name__=='__main__':
    out={};src={}
    for l in T.split('\n'):
        i,b,*R=l.split();out[i]={'b':b}
        for s in 'fm':
            k=b+'-'+s
            if k not in src:
                a=np.array(Image.open(H+'../../n/b-'+k+'.webp').convert('RGBA'));L=a[...,0]*.3+a[...,1]*.59+a[...,2]*.11;src[k]=(cls(a),L,(a[...,3]==255)&(L>26))
            o,L,m=src[k];q=[]
            for r in R:
                c,x=r.split(':');x=x.split('|');x=x[-1] if s=='m' else x[0];z=m&np.isin(o,list(c))
                if z.any():q.append([c]+hx(x)+[round(float(np.percentile(L[z],72)))])
            out[i][s]=q
    json.dump(out,open(H+'COS.json','w'),separators=(',',':'));print(len(out),len(json.dumps(out)))
