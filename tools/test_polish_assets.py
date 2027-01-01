from pathlib import Path
from PIL import Image
import re,json
r=Path(__file__).resolve().parents[1]
for k in 'city forest plain port village cave beach mount desert swamp volcano snow'.split():
 im=Image.open(r/'i'/'polish'/(k+'.webp'));assert im.size==(900,360) and im.mode=='RGB',(k,im.size)
for k in 'slime chick acorn hare caterp pumpkin onion dog stump boar mossball shroom'.split():
 im=Image.open(r/'i'/'polish'/('mob-'+k+'.webp'));a=im.getchannel('A');b=a.getbbox();assert im.size==(224,224) and a.getextrema()==(0,255) and b[0]>=0 and b[2]<=224 and b[3]<=208,(k,b)
D=json.loads((r/'hero.js').read_text().split('const D=')[1].split(';\n')[0])
assert len(D['W'])==253 and all(w[2]>0 and w[3]>0 and isinstance(w[7],str) for w in D['W'].values())
print('PASS: 12 new scene assets, 12 transparent monster assets and 253 original weapon definitions.')
