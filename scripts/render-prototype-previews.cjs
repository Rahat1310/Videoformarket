const path = require('node:path');
const fs = require('node:fs');
const {bundle} = require('@remotion/bundler');
const {getCompositions, openBrowser, renderStill} = require('@remotion/renderer');

async function main() {
  const serveUrl=await bundle({entryPoint:path.resolve('src/index.ts'),rspack:true});
  const browser=await openBrowser('chrome');
  const folder=path.resolve('design/motion-prototype/frames');
  fs.mkdirSync(folder,{recursive:true});
  try {
    const compositions=await getCompositions(serveUrl,{puppeteerInstance:browser});
    const composition=compositions.find(c=>c.id==='Diploma-Motion-Prototype');
    if(!composition)throw new Error('Prototype composition missing');
    const frames=process.argv.slice(2).length ? process.argv.slice(2).map(Number) : [0,24,65,87,100,110,115,116,122,130,146,160,180,200,209];
    for(let i=0;i<frames.length;i+=2){
      await Promise.all(frames.slice(i,i+2).map(async frame=>{
        await renderStill({serveUrl,composition,frame,puppeteerInstance:browser,output:path.join(folder,`frame-${String(frame).padStart(3,'0')}.png`),imageFormat:'png'});
        console.log(`Frame ${frame}`);
      }));
    }
  } finally {await browser.close({silent:true});}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
