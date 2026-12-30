# 改完 hero.src.js 或位置表後跑這支，產生最上層的 hero.js：python3 tools/hero/mk.py
import json,time,os
H=os.path.dirname(os.path.abspath(__file__))+'/'; J=lambda n:json.load(open(H+n+'.json')); A=J('ACC')
r=lambda L:[int(x) if isinstance(x,(int,float)) and float(x).is_integer() else x for x in L]
data=dict(B=J('B'),H=J('HD'),P=J('HIP'),C=J('COS'),**{k:{i:r(v) for i,v in A[k].items()} for k in A})
s=open(H+'hero.src.js').read().replace('/*DATA*/null',json.dumps(data,ensure_ascii=False,separators=(',',':'))).replace('/*VER*/',str(int(time.time()))[-7:])
open(H+'../../hero.js','w').write(s); print(len(s))
