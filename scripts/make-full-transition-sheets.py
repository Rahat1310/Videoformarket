from pathlib import Path
from PIL import Image,ImageDraw,ImageFont

root=Path(__file__).resolve().parents[1]
folder=root/'design/full-production'
output=folder/'transitions'
output.mkdir(exist_ok=True)
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',14)
title_font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',25)
windows=[(list(range(108,135)),'01-lens','CAMERA / APERTURE'),*[(list(range(start,start+15)),name,title) for start,name,title in [(204,'02-china','SKILLS / CHINA'),(324,'03-scholarship','CHINA / SCHOLARSHIP'),(504,'04-room','SCHOLARSHIP / DORMITORY'),(624,'05-learning','DORMITORY / WORKSTATION'),(714,'06-majors','WORKSTATION / MAJORS'),(984,'07-age','MAJORS / ELIGIBILITY'),(1074,'08-seats','ELIGIBILITY / CLASSROOM'),(1134,'09-whatsapp','CLASSROOM / WHATSAPP')]]]
for frames,name,title in windows:
    width,height,columns=170,302,7
    rows=(len(frames)+columns-1)//columns
    canvas=Image.new('RGB',(columns*(width+17)+20,85+rows*(height+43)),'#EAE8E1')
    draw=ImageDraw.Draw(canvas)
    draw.text((19,22),title+' / FRAME-BY-FRAME',font=title_font,fill='#081D3A')
    for i,frame in enumerate(frames):
        source=folder/'frames'/f'frame-{frame:04}.png'
        x=17+(i%columns)*(width+17)
        y=73+(i//columns)*(height+43)
        image=Image.open(source).convert('RGB').resize((width,height),Image.Resampling.LANCZOS)
        canvas.paste(image,(x,y))
        draw.text((x,y+height+7),f'F{frame:04} / {frame/30:.2f}s',font=font,fill='#081D3A')
    canvas.save(output/f'{name}.jpg',quality=93,subsampling=0)
