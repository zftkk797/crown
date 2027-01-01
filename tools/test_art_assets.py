"""Verify the artwork renderer's complete base portrait/head/body asset mapping."""
from pathlib import Path
from PIL import Image
import json,re
root=Path(__file__).resolve().parents[1]
s=(root/'hero.js').read_text()
D=json.loads(re.search(r'const D=(\{.*?\});\n',s).group(1))
races=['salt','horn','fin','moss','ember','tail','dwarf','undead','demon','vamp']
keys={f'{r}-{v}' for r in races for v in range(6)}
assert set(D['H'])==keys
assert {f'{r}-{g}' for r in races for g in ['m','f']}<=set(D['B'])
for k in keys:
 with Image.open(root/'i'/f'p-{k}.webp') as im:
  assert im.height*2==im.width*3,k
  assert im.convert('RGBA').getchannel('A').getextrema()==(0,255),k
 with Image.open(root/'n'/f'h-{k}.webp') as im:
  w=D['H'][k]['w'];assert im.size==(w*6,w),k
  assert im.convert('RGBA').getchannel('A').getextrema()==(0,255),k
for k,b in D['B'].items():
 with Image.open(root/'n'/f'b-{k}.webp') as im:
  assert im.size==(1536,1024),k
  assert len(b['n'])==48,k
  assert im.convert('RGBA').getchannel('A').getextrema()==(0,255),k
for k,size in [('wing',(1024,256)),('tail',(512,768))]:
 with Image.open(root/'n'/f'{k}.webp') as im:assert im.size==size
assert not D['C'],'Old COS.json recolor dictionary must stay disabled'
assert 'Object.assign(D.C,CrownCostumeArt.list)' in s
for group in range(1,5):
 with Image.open(root/'n'/f'costume-stand-{group}.webp') as im:
  assert im.size==(1536,2560) and im.mode=='RGBA'
  for k in range(60):
   a=im.crop((k%6*256,k//6*256,k%6*256+256,k//6*256+256)).getchannel('A')
   assert a.getbbox() is not None and a.getextrema()[0]==0,(group,k)
with Image.open(root/'n'/'costume-hats.webp') as im:
 assert im.size==(960,1152) and im.mode=='RGBA'
 for k in range(120):
  assert im.crop((k%10*96,k//10*96,k%10*96+96,k//10*96+96)).getchannel('A').getbbox() is not None,k
print(f"PASS: {len(keys)} portraits, {len(D['H'])} heads, {len(D['B'])} body sheets, and wing/tail atlases.")
