import {AbsoluteFill,Interactive,interpolate,useCurrentFrame} from 'remotion';
import {EditorialBackground} from '../components/EditorialBackground';
import {StudioType,FloatingSurface,CaptionLabel,SceneFooter,RevealWindow} from '../components/StudioType';
import {AnimatedNumber} from '../components/AnimatedNumber';
import {DrawSVG} from '../components/DrawSVG';
import {campaign} from '../data/campaign';
import {clamp,progress} from '../styles/motion';
import {colors as c} from '../styles/colors';
import {fonts} from '../styles/typography';

const ScholarshipInner=()=>{
  const frame=useCurrentFrame();
  const flash=frame>=96&&frame<100;
  const ink=flash?c.navy:c.ivory;
  return <RevealWindow kind="ink"><EditorialBackground dark/>
    {flash&&<AbsoluteFill style={{backgroundColor:c.ivory}}/>}
    <CaptionLabel y={177} dark={!flash}>THE SCHOLARSHIP ADVANTAGE</CaptionLabel>
    <StudioType x={84} y={284} size={83} start={6} color={ink}>Big ambition.<br/>Less tuition.</StudioType>
    <CaptionLabel y={565} dark={!flash}>ORIGINAL ANNUAL TUITION</CaptionLabel>
    <StudioType x={88} y={613} size={91} start={13} color={flash?'#637387':'#AAB8C8'}>{campaign.originalTuition.toLocaleString('en-US')} <span style={{fontSize:35,letterSpacing:0}}>RMB</span></StudioType>
    <DrawSVG d="M79 685C232 662 438 676 625 648C755 629 827 614 911 584" start={29} end={48} width={7}/>
    <StudioType x={635} y={744} size={48} width={365} start={44} color={flash?c.red:'#FFBEAB'}>−{campaign.scholarshipDeduction.toLocaleString('en-US')} <span style={{fontSize:23}}>RMB</span></StudioType>
    <div style={{position:'absolute',left:88,right:88,top:855,height:1,backgroundColor:'#657488',opacity:.55}}/>
    <div style={{position:'absolute',left:80,top:892,opacity:interpolate(frame,[61,65],[0,1],clamp)}}><AnimatedNumber value={campaign.annualTuition} start={64} size={283} color={ink}/></div>
    <StudioType x={88} y={1224} size={46} start={89} color={ink}>RMB / YEAR <span style={{fontSize:23,letterSpacing:1}}> · FLAT</span></StudioType>
    <div style={{position:'absolute',left:579,top:1303,rotate:'-6deg',border:`2px solid ${ink}`,padding:'13px 20px',color:ink,fontSize:24,fontFamily:fonts.body,letterSpacing:2,opacity:progress(frame,91,102),boxShadow:'0 7px 12px #0000000A'}}>AFTER SCHOLARSHIP</div>
    <FloatingSurface x={88} y={1424} width={904} height={229} start={101} tint="#F8E9DA" tilt={-1} style={{borderRadius:15,padding:'25px 32px'}}>
      <div style={{fontSize:62,fontWeight:800,letterSpacing:-2,color:c.navy}}>{campaign.scholarshipYears} YEARS.</div>
      <div style={{fontFamily:fonts.body,fontSize:30,fontWeight:600,marginTop:11,color:c.navy}}>{campaign.scholarshipType}</div>
      <svg width="95" height="95" viewBox="0 0 100 100" style={{position:'absolute',right:29,top:28}}><circle cx="50" cy="50" r="41" fill="none" stroke={c.red} strokeWidth="3"/><path d="M28 51L44 67L75 34" fill="none" stroke={c.red} strokeWidth="5" pathLength="1" strokeDasharray="1" strokeDashoffset={1-progress(frame,111,125)}/></svg>
    </FloatingSurface>
    <SceneFooter dark={!flash}/>
  </RevealWindow>;
};
export const ScholarshipScene=Interactive.create({Component:ScholarshipInner,layout:'absolute-fill',schema:{...Interactive.backgroundSchema}});
