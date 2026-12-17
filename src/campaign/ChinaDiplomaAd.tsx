import {Audio} from '@remotion/media';
import {AbsoluteFill,Sequence,Track,staticFile,useVideoConfig} from 'remotion';
import {HookScene} from './scenes/HookScene';
import {SkillsScene} from './scenes/SkillsScene';
import {ChinaReveal} from './scenes/ChinaReveal';
import {ScholarshipScene} from './scenes/ScholarshipScene';
import {AccommodationScene} from './scenes/AccommodationScene';
import {LearningScene} from './scenes/LearningScene';
import {MajorsScene} from './scenes/MajorsScene';
import {EligibilityScene} from './scenes/EligibilityScene';
import {UrgencyScene} from './scenes/UrgencyScene';
import {WhatsAppScene} from './scenes/WhatsAppScene';
import {ApertureTransition} from './components/ApertureTransition';
import {campaign} from './data/campaign';
import {fonts} from './styles/typography';

export const CampaignAudio=()=> <>
  <Track name="Original 118 BPM score"><Audio name="Full instrumental score" src={staticFile('campaign/audio/full-music.wav')} volume={campaign.voiceover? .24:.72}/></Track>
  <Track name="Original synchronized Foley"><Audio name="Full visual action Foley" src={staticFile('campaign/audio/full-foley.wav')} volume={campaign.voiceover? .56:.8}/></Track>
  {campaign.voiceover&&<Track name="Supplied Bangla narration"><Audio name="Campaign voiceover" src={staticFile(campaign.voiceover)} volume={1}/></Track>}
</>;

export const ChinaDiplomaAd=({sound=true}:{sound?:boolean})=>{
  const {fps}=useVideoConfig();
  return <AbsoluteFill style={{fontFamily:fonts.headline,color:'#081D3A',backgroundColor:'#FAF8F3',overflow:'hidden'}}>
    <Sequence name="01 SSC next move" durationInFrames={116}><HookScene name="Opening typography and career objects" style={{fontFamily:'Sora',color:'#081D3A'}}/></Sequence>
    <Sequence name="02 Learn a skill" from={116} durationInFrames={100}><SkillsScene name="Skills object choreography" style={{fontFamily:'Sora',color:'#081D3A'}}/></Sequence>
    <Sequence name="Camera aperture bridge" from={116} durationInFrames={19} layout="none"><ApertureTransition/></Sequence>
    <Sequence name="03 Destination China" from={6.8*fps} durationInFrames={4.4*fps}><ChinaReveal name="Flight route and original college asset"/></Sequence>
    <Sequence name="04 Scholarship" from={10.8*fps} durationInFrames={6.4*fps}><ScholarshipScene name="Tuition calculation and rolling number"/></Sequence>
    <Sequence name="05 Accommodation" from={16.8*fps} durationInFrames={4.4*fps}><AccommodationScene name="Dormitory construction and cost"/></Sequence>
    <Sequence name="06 Practical learning" from={20.8*fps} durationInFrames={3.4*fps}><LearningScene name="Practical workstation"/></Sequence>
    <Sequence name="07 Four majors" from={23.8*fps} durationInFrames={9.4*fps}><MajorsScene name="Individual major animations and collected layout"/></Sequence>
    <Sequence name="08 Eligibility" from={32.8*fps} durationInFrames={3.4*fps}><EligibilityScene name="Age ruler and confirmed admission"/></Sequence>
    <Sequence name="09 Limited seats" from={35.8*fps} durationInFrames={2.4*fps}><UrgencyScene name="Classroom occupancy metaphor"/></Sequence>
    <Sequence name="10 WhatsApp" from={37.8*fps} durationInFrames={7.2*fps}><WhatsAppScene name="Profile assessment and message conversion"/></Sequence>
    {sound&&<CampaignAudio/>}
  </AbsoluteFill>;
};
