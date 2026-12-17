"""Review frame arrangements only; original user assets are not altered."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

root=Path(__file__).resolve().parents[1]
folder=root/'design/motion-prototype'
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',18)
bold=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',32)

def make(frames,columns,title,filename,width=260):
    height=round(width*1920/1080)
    rows=(len(frames)+columns-1)//columns
    canvas=Image.new('RGB',(columns*(width+24)+24,110+rows*(height+58)),'#EAE8E1')
    draw=ImageDraw.Draw(canvas)
    draw.text((24,24),title,font=bold,fill='#081D3A')
    for index,frame in enumerate(frames):
        source=folder/'frames'/f'frame-{frame:03}.png'
        if not source.exists():
            raise FileNotFoundError(source)
        x=24+(index%columns)*(width+24)
        y=95+(index//columns)*(height+58)
        image=Image.open(source).convert('RGB').resize((width,height),Image.Resampling.LANCZOS)
        canvas.paste(image,(x,y))
        draw.text((x,y+height+9),f'{frame/30:.2f}s / F{frame:03}',font=font,fill='#081D3A')
    canvas.save(folder/filename,quality=94,subsampling=0)

make([0,24,65,87,100,110,115,116,122,130,146,160,180,200,209],5,'YOUR NEXT LINE. / MOTION REVIEW 01','contact-sheet.jpg')
transition=list(range(108,135))
if all((folder/'frames'/f'frame-{f:03}.png').exists() for f in transition):
    make(transition,7,'CAMERA → APERTURE / EVERY FRAME','transition-contact-sheet.jpg',220)
