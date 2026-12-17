import {Audio} from '@remotion/media';
import {AbsoluteFill, Sequence, Track, staticFile, useVideoConfig} from 'remotion';
import {HookScene} from './scenes/HookScene';
import {SkillsScene} from './scenes/SkillsScene';
import {ApertureTransition} from './components/ApertureTransition';
import {fonts} from './styles/typography';
import {colors as c} from './styles/colors';

export const MotionPrototype=({sound=true}: {sound?:boolean})=>{
  const {fps}=useVideoConfig();
  return <AbsoluteFill style={{fontFamily:fonts.headline,color:c.navy,backgroundColor:c.ivory,overflow:'hidden'}}>
    <Track name="Opening and skills">
      <HookScene name="01 SSC next move" durationInFrames={116} style={{fontFamily:'Plus Jakarta Sans',color:'#081D3A'}}/>
      <SkillsScene name="02 Learn a skill build your future" from={116} durationInFrames={7*fps-116} style={{fontFamily:'Plus Jakarta Sans',color:'#081D3A'}}/>
    </Track>
    <Sequence name="Lens aperture reveal" from={116} durationInFrames={19} layout="none"><ApertureTransition/></Sequence>
    {sound && <>
      <Track name="Original instrumental"><Audio name="Original 118 BPM prototype score" src={staticFile('campaign/audio/prototype-music.wav')} volume={.72}/></Track>
      <Track name="Synchronized Foley"><Audio name="Paper pencil lens and construction Foley" src={staticFile('campaign/audio/prototype-foley.wav')} volume={.8}/></Track>
    </>}
  </AbsoluteFill>;
};
