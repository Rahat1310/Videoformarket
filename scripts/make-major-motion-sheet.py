from pathlib import Path
from PIL import Image,ImageDraw,ImageFont

root=Path(__file__).resolve().parents[1]
folder=root/'design/full-production'
w,h=160,284
canvas=Image.new('RGB',(1420,1380),'#EAE8E1')
draw=ImageDraw.Draw(canvas)
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15)
bold=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',25)
draw.text((24,20),'3D MAJORS / REVEAL → FOCUS → SOFTEN → HANDOFF',font=bold,fill='#081D3A')
for row in range(4):
    for col,local in enumerate([0,6,12,21,30,37,44,51]):
        frame=714+row*53+local
        x,y=24+col*174,74+row*324
        image=Image.open(folder/'frames'/f'frame-{frame:04}.png').convert('RGB').resize((w,h),Image.Resampling.LANCZOS)
        canvas.paste(image,(x,y))
        draw.text((x,y+h+7),f'{frame/30:.2f}s / +{local}f',font=font,fill='#081D3A')
canvas.save(folder/'majors-motion-review.jpg',quality=95,subsampling=0)
