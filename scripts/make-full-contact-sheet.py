from pathlib import Path
from PIL import Image,ImageDraw,ImageFont

root=Path(__file__).resolve().parents[1]
folder=root/'design/full-production'
frames=[(65,'01 / AFTER SSC'),(200,'02 / SKILLS'),(292,'03 / CHINA'),(450,'04 / SCHOLARSHIP'),(593,'05 / ACCOMMODATION'),(690,'06 / PRACTICAL LEARNING'),(966,'07 / FOUR MAJORS'),(1047,'08 / ELIGIBILITY'),(1120,'09 / LIMITED SEATS'),(1290,'10 / WHATSAPP')]
w,h=300,533
canvas=Image.new('RGB',(1664,1320),'#EAE8E1')
draw=ImageDraw.Draw(canvas)
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',16)
bold=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',31)
draw.text((24,23),'YOUR NEXT LINE. / 3D REVISION',font=bold,fill='#081D3A')
draw.text((24,68),'STUDY ABROAD CONSULTANT · 45 SECONDS · 1080 × 1920 · ENGLISH VISUALS',font=font,fill='#5B6876')
for i,(frame,label) in enumerate(frames):
    x=24+(i%5)*328
    y=114+(i//5)*592
    image=Image.open(folder/'frames'/f'frame-{frame:04}.png').convert('RGB').resize((w,h),Image.Resampling.LANCZOS)
    canvas.paste(image,(x,y))
    draw.text((x,y+h+13),label,font=font,fill='#081D3A')
    draw.text((x,y+h+36),f'{frame/30:.2f}s',font=font,fill='#5B6876')
canvas.save(folder/'contact-sheet.jpg',quality=95,subsampling=0)
