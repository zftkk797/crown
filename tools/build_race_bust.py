#!/usr/bin/env python3
"""Build a small, lossless preview atlas from the current game's existing novice sprites.
Run at the repo root: python tools/build_race_bust.py
Does not change the original atlases or saved-game data.
"""
from pathlib import Path
from PIL import Image, ImageChops
import re, sys

root = Path(sys.argv[1] if len(sys.argv) > 1 else '.').resolve()
src = (root/'index.html').read_text(encoding='utf-8')
order = re.search(r"const RK=\[(.*?)\],LB=", src)
table = re.search(r"const ATL=Object.fromEntries\(`(.*?)`\.split", src, re.S)
if not order or not table:
    raise SystemExit('Cannot find current race ordering or atlas manifest; review code first.')
races = re.findall(r"'([^']+)'", order.group(1))
# Renderer uses six variants, 128px frames. Column 7 is the bust.
assert len(races)==10 and len(set(races))==10, f'Unexpected races: {races}; update dimensions and renderer together.'
atlas = {}
for row in table.group(1).splitlines():
    file,w,h,names = row.split()
    for idx,name in enumerate(names.split(',')):
        if name in atlas: raise ValueError(f'Duplicate atlas key: {name}')
        atlas[name] = (file,int(w),int(h),idx*int(h))
out = Image.new('RGBA',(6*128,len(races)*128))
source_bytes=0
source_decode=0
for r,race in enumerate(races):
    file,w,h,y=atlas[f'h-{race}-nv']
    path=root/'i'/f'{file}.webp'
    source_bytes+=path.stat().st_size
    with Image.open(path) as im:
        source_decode+=im.width*im.height*4
        im=im.convert('RGBA')
        assert y+6*128<=im.height and 8*128<=im.width
        for appearance in range(6):
            tile=im.crop((7*128,y+appearance*128,8*128,y+(appearance+1)*128))
            if not tile.getchannel('A').getbbox(): raise ValueError(f'Empty portrait: {race}/{appearance}')
            out.paste(tile,(appearance*128,r*128))
target=root/'i'/'race-bust-v1.webp'
out.save(target,format='WEBP',lossless=True,quality=100,method=6,exact=True)
with Image.open(target) as reopened:
    im=reopened.convert('RGBA')
    # compare alpha and visible RGBA pixels; color in fully transparent pixels is not visible.
    assert im.size==out.size
    mismatch=ImageChops.difference(out,im)
    assert not mismatch.getchannel('A').getbbox()
    for channel in 'RGB':
        assert not ImageChops.multiply(mismatch.getchannel(channel),out.getchannel('A')).getbbox()
print(f'{len(races)*6} verified portraits, {target.stat().st_size:,} bytes; source atlases {source_bytes:,} bytes; decoded RGBA source {source_decode/1024**2:.1f} MiB vs preview {im.width*im.height*4/1024**2:.2f} MiB')
