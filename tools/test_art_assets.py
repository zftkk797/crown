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
drawn=json.loads((root/'costume-drawn-data.js').read_text().removeprefix('const CrownDrawnCostumeData=').strip().removesuffix(';'))
assert sorted(drawn['ids'])==list(range(1,121))
assert len(drawn['bodies'])==240 and len(drawn['hats'])==120
assert set(map(int,drawn['backs']))==set(range(1,24))|{25}
for key,b in drawn['bodies'].items():
 assert b['drawn'] and len(b['n'])==48 and len(b['h'])==96 and len(b['p'])==48,key
 with Image.open(root/'n'/f'b-{key}.webp') as im:
  assert im.size==(1536,1024),key
  for i in range(12):
   a=im.crop((i%6*256,i//6*256,i%6*256+256,i//6*256+256)).convert('RGBA').getchannel('A')
   assert a.getbbox() is not None and a.getextrema()==(0,255),(key,i)
for field in ('hats','backs'):
 for key,m in drawn[field].items():
  with Image.open(root/'n'/(m['file']+'.webp')) as im:
   assert im.size==(1536,1024)
   a=im.crop((m['x'],m['y'],m['x']+256,m['y']+256)).convert('RGBA').getchannel('A')
   assert a.getbbox() is not None and a.getextrema()==(0,255),(field,key)
print(f"PASS: {len(keys)} portraits, {len(D['H'])} heads, {len(D['B'])} base bodies, 240 painted costume sheets, 120 drawn hats and 24 backs.")
