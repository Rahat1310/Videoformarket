"""Validate the exported review file and measure decoded audio sample levels."""
import array
import json
import math
import subprocess
import tempfile
import wave
from pathlib import Path

root=Path(__file__).resolve().parents[1]
binary=root/'node_modules/@remotion/compositor-linux-x64-gnu'
video=root/'out/diploma-motion-prototype.mp4'
result=json.loads(subprocess.check_output([str(binary/'ffprobe'),'-v','error','-show_streams','-show_format','-of','json',str(video)]))
picture=next(s for s in result['streams'] if s['codec_type']=='video')
sound=next(s for s in result['streams'] if s['codec_type']=='audio')
assert (picture['width'],picture['height'],picture['r_frame_rate'],int(picture['nb_frames'])) == (1080,1920,'30/1',210)
assert picture['codec_name']=='h264' and picture['pix_fmt']=='yuv420p'
assert sound['codec_name']=='aac'
with tempfile.TemporaryDirectory(prefix='diploma-audio-review-') as temp:
    decoded=Path(temp)/'mix.wav'
    subprocess.run([str(binary/'ffmpeg'),'-hide_banner','-loglevel','error','-y','-i',str(video),'-vn','-c:a','pcm_s16le',str(decoded)],check=True)
    with wave.open(str(decoded),'rb') as source:
        pcm=array.array('h',source.readframes(source.getnframes()))
    peak=max(abs(v) for v in pcm)/32768
    rms=math.sqrt(sum(v*v for v in pcm)/len(pcm))/32768
    assert peak < .999, 'Decoded audio reaches sample clipping'
report={
    'composition':'Diploma-Motion-Prototype',
    'video':{'width':1080,'height':1920,'fps':30,'frames':210,'durationSeconds':7,'codec':'h264','pixelFormat':'yuv420p'},
    'containerDurationSeconds':float(result['format']['duration']),
    'audio':{'codec':'aac','channels':sound['channels'],'samplePeakDbfs':round(20*math.log10(peak),2),'rmsDbfs':round(20*math.log10(rms),2),'sampleClipping':False,'auditionStatus':'not auditioned; this interface cannot receive audio input'},
    'narrationIncluded':False,
    'visualLanguage':'English',
    'captionLanguage':'English',
    'checks':{'dimensionsAndFrameCount':'pass','videoCodec':'pass','decodedAudioSamplePeak':'pass'},
}
(root/'design/motion-prototype/technical-check.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2))
