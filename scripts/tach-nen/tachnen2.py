import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
U='/mnt/user-data/uploads/hearth/'
M0={'ngoi':'10fae7df-4aa0-4232-a58a-5528a20c11bb','dibo':'f566f38f-4dfc-4957-8f2e-ebc25c492c25','vaytay':'e6319336-e25a-4f0c-bcf1-e247b5f066b2',
 'chay':'de4c2310-df49-49ba-b8c9-32aee81907cf','xoay':'237b8e6d-9e52-4fce-95d8-36d4b23d3be5','vui':'6e91838c-1f62-404f-b0c3-4068af9bc8d1',
 'tomo':'d22bdffc-8b00-44eb-86f3-5d45e8dab0f8','gian':'006f6f87-0925-418a-a2b3-6dddcffd6816','ngac':'5762ebaa-f842-46d1-970c-b22bc461b633',
 'ngu':'13a7bec5-57da-4dde-bcc0-246d4320c1a1','dung':'0340be56-bae3-48ad-ac6f-1affe6912016'}
M={'nhay':'1bc93287-5af2-4997-ab5b-4704ef05c1d5','ngu':'fe86bed3-29fa-450d-a791-68dcd50880c3','tomo':'20e5226e-c133-4ec5-bf94-6ae0496a2c21',
 'vui':'47d3545f-559d-4524-8a3b-b7c84d483d3b','ngoi':'92583226-88c2-47e1-95c9-d7a6bdc6a97c','vaytay':'88d020f0-b394-46cd-b498-d1997602ef13','gian':'292dfa29-ede1-403d-9709-0ede25a28133'}
if len(sys.argv)>2 and sys.argv[2]=='cu': M=M0
out=sys.argv[1]
for k,d in M.items():
    im=Image.open(f'{U}{d}/{d}.png').convert('RGB'); a=np.asarray(im).astype(int)
    mn=a.min(2); mx=a.max(2)
    cand=((mn>212)&(mx-mn<26)).astype(np.uint8)*255
    m=Image.fromarray(cand,'L').copy(); W,H=m.size
    for x in range(0,W,4):
        for y in (0,H-1):
            if m.getpixel((x,y))==255: ImageDraw.floodfill(m,(x,y),128)
    for y in range(0,H,4):
        for x in (0,W-1):
            if m.getpixel((x,y))==255: ImageDraw.floodfill(m,(x,y),128)
    bg=(np.asarray(m)==128)
    al=Image.fromarray(((~bg)*255).astype(np.uint8),'L').filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.1))
    rgba=im.copy(); rgba.putalpha(al)
    bb=al.point(lambda v:255 if v>40 else 0).getbbox(); rgba=rgba.crop(bb)
    # vuông, nhân vật đứng đáy
    s=max(rgba.size); c=Image.new('RGBA',(s,s),(0,0,0,0)); c.paste(rgba,((s-rgba.size[0])//2,s-rgba.size[1]),rgba)
    c=c.resize((256,256),Image.LANCZOS); c.save(f'{out}/{k}.webp','WEBP',quality=86,method=6)
    print(k,bb,s)
