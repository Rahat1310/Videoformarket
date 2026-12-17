const path=require('node:path');
const fs=require('node:fs');
const {bundle}=require('@remotion/bundler');
const {selectComposition,renderFrames,openBrowser}=require('@remotion/renderer');
async function main(){
  const force=process.argv.find(arg=>arg.startsWith('--force='))?.split('=')[1];
  const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts'),rspack:true});
  const browser=await openBrowser('chrome');
  const jobs=['camera','store','data','interior','dorm','workstation'].map(kind=>({kind,shutterPass:false}));
  jobs.push({kind:'camera',shutterPass:true});
  try{
    for(const props of jobs){
      const frames=Array.from({length:props.shutterPass?13:31},(_,i)=>i);
      const folder=path.resolve(`public/campaign/3d/${props.kind}`);
      fs.mkdirSync(folder,{recursive:true});
      const name=f=>path.join(folder,`${props.shutterPass?'shutter':'pose'}-${String(f).padStart(3,'0')}.png`);
      if(force!=='all'&&force!==props.kind&&frames.every(f=>fs.existsSync(name(f)))){console.log(`Cached ${props.kind} ${props.shutterPass?'shutter':''}`);continue;}
      const composition=await selectComposition({serveUrl,id:'Model-Bake',inputProps:props,puppeteerInstance:browser});
      await renderFrames({serveUrl,composition,inputProps:props,frames,imageFormat:'png',outputDir:null,concurrency:2,puppeteerInstance:browser,
        onStart:()=>console.log(`Baking ${props.kind} ${props.shutterPass?'shutter':''}`),onFrameBuffer:(buffer,frame)=>fs.writeFileSync(name(frame),buffer),onFrameUpdate:n=>{if(n%10===0)console.log(`${props.kind}: ${n}/${frames.length}`);}});
    }
    const folder=path.resolve('public/campaign/3d/journey');fs.mkdirSync(folder,{recursive:true});
    const frames=Array.from({length:33},(_,i)=>83+i);
    const name=f=>path.join(folder,`frame-${String(f).padStart(3,'0')}.png`);
    if(force==='all'||force==='journey'||!frames.every(f=>fs.existsSync(name(f)))){
      const composition=await selectComposition({serveUrl,id:'Camera-Journey-Bake',puppeteerInstance:browser});
      await renderFrames({serveUrl,composition,inputProps:{},frames,imageFormat:'png',outputDir:null,concurrency:2,puppeteerInstance:browser,onStart:()=>console.log('Baking full-resolution lens flight'),onFrameBuffer:(buffer,f)=>fs.writeFileSync(name(f),buffer),onFrameUpdate:n=>{if(n%10===0)console.log(`Lens flight: ${n}/33`);}});
    }
  }finally{await browser.close({silent:true});}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
