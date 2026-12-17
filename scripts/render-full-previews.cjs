const path=require('node:path');
const fs=require('node:fs');
const {bundle}=require('@remotion/bundler');
const {getCompositions,openBrowser,renderStill}=require('@remotion/renderer');

async function main(){
  const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts'),rspack:true});
  const browser=await openBrowser('chrome');
  const folder=path.resolve('design/full-production/frames');
  fs.mkdirSync(folder,{recursive:true});
  try{
    const compositions=await getCompositions(serveUrl,{puppeteerInstance:browser,inputProps:{sound:false}});
    const composition=compositions.find(c=>c.id==='Diploma-China-Full');
    if(!composition)throw new Error('Full composition missing');
    const args=process.argv.slice(2);
    const frames=args.includes('--transitions')?[...Array.from({length:27},(_,i)=>108+i),...[204,324,504,624,714,984,1074,1134].flatMap(s=>Array.from({length:15},(_,i)=>s+i))]:args.length?args.map(Number):[0,65,200,292,450,593,690,755,810,863,918,966,1047,1120,1200,1290,1349];
    for(let i=0;i<frames.length;i+=2){
      await Promise.all(frames.slice(i,i+2).map(async frame=>{
        await renderStill({serveUrl,composition,frame,inputProps:{sound:false},puppeteerInstance:browser,output:path.join(folder,`frame-${String(frame).padStart(4,'0')}.png`),imageFormat:'png'});
        console.log(`Full frame ${frame}`);
      }));
    }
  }finally{await browser.close({silent:true});}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
