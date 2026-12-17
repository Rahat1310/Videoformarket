const path=require('node:path');
const fs=require('node:fs');
const {execFileSync}=require('node:child_process');
const {bundle}=require('@remotion/bundler');
const {selectComposition,renderMedia,RenderInternals}=require('@remotion/renderer');

async function main(){
  const partArg=process.argv.find(arg=>arg.startsWith('--part='));
  if(process.argv.includes('--assemble')){
    const folder=path.resolve('out/parts');
    const files=Array.from({length:5},(_,i)=>path.join(folder,`part-${i}.mp4`));
    files.forEach(file=>{if(!fs.existsSync(file))throw new Error(`Missing ${file}`);});
    const list=path.join(folder,'concat.txt');
    fs.writeFileSync(list,files.map(file=>`file '${file.split(path.sep).join('/').replaceAll("'","'\\''")}'`).join('\n')+'\n');
    const mix=path.join(folder,'full-mix.wav');
    if(!process.argv.includes('--reuse-audio')||!fs.existsSync(mix)){
      const audioServeUrl=await bundle({entryPoint:path.resolve('src/index.ts'),rspack:true});
      const audioComposition=await selectComposition({serveUrl:audioServeUrl,id:'Diploma-Audio-Mix'});
      await renderMedia({serveUrl:audioServeUrl,composition:audioComposition,codec:'wav',outputLocation:mix,concurrency:1});
    }
    const ffmpeg=RenderInternals.getExecutablePath({type:'ffmpeg',indent:false,logLevel:'error',binariesDirectory:null});
    execFileSync(ffmpeg,['-v','error','-y','-f','concat','-safe','0','-i',list,'-i',mix,'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','320k','-t','45','-movflags','+faststart',path.resolve('out/china-diploma-3d.mp4')],{stdio:'inherit'});
    console.log('Finished: out/china-diploma-3d.mp4');return;
  }
  if(!partArg){
    for(let part=0;part<5;part++)execFileSync(process.execPath,[__filename,`--part=${part}`],{stdio:'inherit'});
    execFileSync(process.execPath,[__filename,'--assemble'],{stdio:'inherit'});return;
  }
  const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts'),rspack:true});
  const composition=await selectComposition({serveUrl,id:'Diploma-China-Full'});
  let last=-1;
  const part=partArg?Number(partArg.split('=')[1]):null;
  if(part!==null&&(!Number.isInteger(part)||part<0||part>4))throw new Error('Part must be 0–4');
  if(part!==null)fs.mkdirSync(path.resolve('out/parts'),{recursive:true});
  await renderMedia({serveUrl,composition,codec:'h264',crf:16,pixelFormat:'yuv420p',jpegQuality:95,concurrency:2,
    ...(part!==null?{frameRange:[part*270,part*270+269],muted:true}:{}),
    outputLocation:path.resolve(part===null?'out/china-diploma-3d.mp4':`out/parts/part-${part}.mp4`),
    onProgress:({renderedFrames,encodedFrames})=>{const bucket=Math.floor(renderedFrames/30);if(bucket!==last){last=bucket;console.log(JSON.stringify({renderedFrames,encodedFrames,total:part===null?composition.durationInFrames:270,part}));}},
    onBrowserLog:log=>{if(log.type==='error')console.error(log.text);},
  });
  console.log(`Finished: ${part===null?'full video':`part ${part}`}`);
}
main().catch(error=>{console.error(error);process.exitCode=1;});
