import array
import json
import math
import subprocess
import tempfile
import wave
import sys
from pathlib import Path

root=Path(__file__).resolve().parents[1]
binary=root/'node_modules/@remotion/compositor-linux-x64-gnu'
video=Path(sys.argv[1]) if len(sys.argv)>1 else root/'out/china-diploma-3d.mp4'
result=json.loads(subprocess.check_output([str(binary/'ffprobe'),'-v','error','-show_streams','-show_format','-of','json',str(video)]))
picture=next(s for s in result['streams'] if s['codec_type']=='video')
sound=next(s for s in result['streams'] if s['codec_type']=='audio')
assert (picture['width'],picture['height'],picture['r_frame_rate'],int(picture['nb_frames']))==(1080,1920,'30/1',1350)
assert picture['codec_name']=='h264' and picture['pix_fmt']=='yuv420p'
assert sound['codec_name']=='aac'
with tempfile.TemporaryDirectory(prefix='china-ad-audio-') as temp:
    decoded=Path(temp)/'mix.wav'
    subprocess.run([str(binary/'ffmpeg'),'-hide_banner','-loglevel','error','-y','-i',str(video),'-vn','-c:a','pcm_s16le',str(decoded)],check=True)
    with wave.open(str(decoded),'rb') as source:
        pcm=array.array('h',source.readframes(source.getnframes()))
    peak=max(abs(v) for v in pcm)/32768
    rms=math.sqrt(sum(v*v for v in pcm)/len(pcm))/32768
    assert peak<.999,'Decoded audio reaches sample clipping'
report={
  'composition':'Diploma-China-Full',
  'sourceVideo':str(video),
  'visualRevision':'Custom 3D artwork, glyph reveals, curved surfaces and subject-focus choreography',
  'video':{'width':1080,'height':1920,'fps':30,'frames':1350,'durationSeconds':45,'codec':'h264','pixelFormat':'yuv420p'},
  'containerDurationSeconds':float(result['format']['duration']),
  'fileSizeBytes':int(result['format']['size']),
  'audio':{'codec':'aac','channels':sound['channels'],'samplePeakDbfs':round(20*math.log10(peak),2),'rmsDbfs':round(20*math.log10(rms),2),'sampleClipping':False,'auditionStatus':'not auditioned; audio input unavailable'},
  'narrationIncluded':False,
  'visualLanguage':'English',
  'captionTimingStatus':'pending supplied voiceover',
  'campaignValuesReviewed':{'annualTuitionRmb':8000,'annualAccommodationRmb':2400,'scholarshipYears':3,'scholarshipType':'unconditional','ageRange':'18–30','intake':'March 2027','whatsapp':'+880 1354-935958'},
}
(root/'design/full-production/technical-check.json').write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n')
print(json.dumps(report,indent=2,ensure_ascii=False))
