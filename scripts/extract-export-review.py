"""Review the actual encoded picture frames, including every main transition frame."""
import subprocess
import sys
from pathlib import Path
from PIL import Image

root=Path(__file__).resolve().parents[1]
args=[arg for arg in sys.argv[1:] if not arg.startswith('--part=')]
video=Path(args[0]) if args else root/'out/china-diploma-3d.mp4'
part_arg=next((arg for arg in sys.argv[1:] if arg.startswith('--part=')),None)
if part_arg is None:
    for part in range(5):
        subprocess.run([sys.executable,__file__,str(video),f'--part={part}'],check=True)
    sys.exit(0)
part=int(part_arg.split('=')[1])
assert 0<=part<5
part_start,part_end=part*270,(part+1)*270
folder=root/'design/full-production/frames'
folder.mkdir(parents=True,exist_ok=True)
selected={0,65,200,292,420,450,593,690,755,810,863,918,966,1047,1120,1170,1185,1190,1200,1210,1260,1290,1349}
selected.update(range(82,135))
selected.update(range(0,22,3))
for major in range(4):
    selected.update(714+major*53+i for i in [0,6,12,21,30,37,44,51])
for start in [204,324,504,624,714,984,1074,1134]:
    selected.update(range(start,start+15))
# Include the focused-subject handoffs and the individual-glyph reveal.
for start in [714+53,714+106,714+159,714+212]:
    selected.update(range(start-4,start+12))
ffmpeg=root/'node_modules/@remotion/compositor-linux-x64-gnu/ffmpeg'
process=subprocess.Popen([str(ffmpeg),'-v','error','-ss',str(part_start/30),'-i',str(video),'-frames:v','270','-an','-c:v','rawvideo','-threads','1','-f','image2pipe','-pix_fmt','rgb24','pipe:1'],stdout=subprocess.PIPE)
size=1080*1920*3
count=0
for frame in range(part_start,part_end):
    pixels=process.stdout.read(size)
    if len(pixels)!=size:
        raise RuntimeError(f'Incomplete decoded frame {frame}')
    if frame in selected:
        Image.frombytes('RGB',(1080,1920),pixels).save(folder/f'frame-{frame:04}.png',compress_level=1)
        count+=1
# Drain any muxer tail before closing the pipe; closing immediately can race its final write.
tail=process.stdout.read()
process.stdout.close()
assert process.wait()==0
assert len(tail)==0,f'Unexpected raw picture tail: {len(tail)} bytes'
print(f'Part {part}: extracted {count} full-resolution review frames from the encoded MP4.')
