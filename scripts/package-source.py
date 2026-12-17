"""Package the editable project, campaign assets and representative review frames."""
import json
import zipfile
from pathlib import Path

root=Path(__file__).resolve().parents[1]
output=root/'out/study-abroad-remotion-3d-source.zip'
root_files=['README.md','VIDEO-GUIDE.md','package.json','package-lock.json','tsconfig.json','remotion.config.ts','eslint.config.mjs','.prettierrc','.gitignore']
files=[root/name for name in root_files if (root/name).exists()]
for folder in ['src','public','scripts']:
    files.extend(p for p in (root/folder).rglob('*') if p.is_file() and '__pycache__' not in p.parts)
files.append(root/'design/ART-DIRECTION.md')
files.extend(p for p in (root/'design/full-production').iterdir() if p.is_file())
files.extend((root/'design/full-production/transitions').glob('*.jpg'))
for frame in [0,65,200,292,420,450,593,690,755,810,863,918,966,1047,1120,1200,1260,1290,1349]:
    files.append(root/'design/full-production/frames'/f'frame-{frame:04}.png')
files=sorted(set(p for p in files if p.exists()),key=lambda p:str(p.relative_to(root)))
manifest={'project':'Study Abroad Consultant / Diploma in China','spec':'1080x1920 / 30fps / 45s','narration':'pending supplied Bangla recording','visualLanguage':'English','entryComposition':'Diploma-China-Full','visualRevision':'custom 3D models / glyph choreography / curved surfaces','previewVideo':'out/china-diploma-3d.mp4','files':[str(p.relative_to(root)) for p in files]}
with zipfile.ZipFile(output,'w',zipfile.ZIP_DEFLATED,compresslevel=6) as archive:
    for file in files:
        archive.write(file,'my-video/'+str(file.relative_to(root)))
    archive.write(root/'Ref1/offer.pdf','my-video/reference/offer-original.pdf')
    archive.writestr('my-video/SOURCE-MANIFEST.json',json.dumps(manifest,indent=2)+'\n')
with zipfile.ZipFile(output) as archive:
    assert archive.testzip() is None
    for required in ['my-video/src/campaign/ChinaDiplomaAd.tsx','my-video/src/campaign/data/campaign.ts','my-video/public/campaign/audio/full-music.wav','my-video/public/campaign/audio/full-foley.wav','my-video/public/campaign/logo-original.jpeg','my-video/public/campaign/quanzhou-campus.webp','my-video/package-lock.json']:
        assert required in archive.namelist(),required
print(json.dumps({'archive':str(output),'files':len(files)+2,'sizeBytes':output.stat().st_size,'crcCheck':'pass'}))
