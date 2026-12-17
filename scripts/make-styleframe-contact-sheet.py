"""Arrange rendered design frames for review; do not modify original client assets."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[1]
folder = root / 'design/styleframes'
canvas = Image.new('RGB', (2240, 1080), '#EAE8E1')
draw = ImageDraw.Draw(canvas)
font_path = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
bold_path = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
title = ImageFont.truetype(bold_path, 42)
small = ImageFont.truetype(font_path, 20)
label = ImageFont.truetype(bold_path, 18)
draw.text((48, 34), 'YOUR NEXT LINE.', font=title, fill='#081D3A')
draw.text((48, 96), 'STUDY ABROAD CONSULTANT  /  DIPLOMA IN CHINA', font=small, fill='#5B6876')
draw.text((1688, 49), 'ART DIRECTION / REVIEW 01', font=small, fill='#081D3A')
draw.text((1688, 82), 'STATIC FRAMES · 1080 × 1920', font=small, fill='#5B6876')
frames = [('01-hook','01  OPENING HOOK'), ('02-china','02  DESTINATION'), ('03-scholarship','03  SCHOLARSHIP'), ('04-majors','04  FOUR MAJORS'), ('05-whatsapp','05  WHATSAPP CTA')]
for index, (name, caption) in enumerate(frames):
    x = 48 + index * 438
    frame = Image.open(folder / f'{name}.png').convert('RGB').resize((392, 697), Image.Resampling.LANCZOS)
    draw.rectangle((x+6, 169, x+398, 866), fill='#D3D1CA')
    canvas.paste(frame, (x, 160))
    draw.text((x, 884), caption, font=label, fill='#081D3A')
draw.line((48, 952, 2192, 952), fill='#C4C6C0', width=1)
draw.text((48, 979), 'ONE RED LINE. FIVE DESIGNED MOMENTS. ONE CONTINUOUS JOURNEY.', font=small, fill='#081D3A')
draw.text((48, 1017), 'Design approval → 7-second motion prototype → full production', font=small, fill='#5B6876')
canvas.save(folder / 'contact-sheet.jpg', quality=95, subsampling=0)
