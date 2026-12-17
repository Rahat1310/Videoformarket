const path = require('node:path');
const {bundle} = require('@remotion/bundler');
const {getCompositions, openBrowser, renderStill} = require('@remotion/renderer');

async function main() {
  const serveUrl = await bundle({entryPoint:path.resolve('src/index.ts'), rspack:true});
  const browser = await openBrowser('chrome');
  try {
    const compositions = await getCompositions(serveUrl, {puppeteerInstance:browser});
    const frames = [
      ['Style-01-Hook','01-hook'], ['Style-02-China','02-china'],
      ['Style-03-Scholarship','03-scholarship'], ['Style-04-Majors','04-majors'],
      ['Style-05-WhatsApp','05-whatsapp'],
    ];
    // One shared bundle, two concurrent browser pages, full 1080 x 1920 PNGs.
    for (let i=0;i<frames.length;i+=2) {
      await Promise.all(frames.slice(i,i+2).map(async ([id,name])=>{
        const composition = compositions.find(comp=>comp.id===id);
        if (!composition) throw new Error(`Missing composition ${id}`);
        await renderStill({serveUrl,composition,output:path.resolve(`design/styleframes/${name}.png`),puppeteerInstance:browser,imageFormat:'png'});
        console.log(`Rendered ${id}`);
      }));
    }
  } finally {await browser.close({silent:true});}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
