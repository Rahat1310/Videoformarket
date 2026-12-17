import {Interactive,useCurrentFrame} from 'remotion';
import {EditorialBackground} from '../components/EditorialBackground';
import {StudioType,CaptionLabel,SceneFooter,RevealWindow} from '../components/StudioType';
import {Dormitory} from '../illustrations/Dormitory';
import {DrawSVG} from '../components/DrawSVG';
import {campaign} from '../data/campaign';
import {progress} from '../styles/motion';
import {colors as c} from '../styles/colors';
import {fonts} from '../styles/typography';

const AccommodationInner=()=>{
  const frame=useCurrentFrame();
  return <RevealWindow kind="paper"><EditorialBackground/>
    <CaptionLabel y={177}>STUDENT ACCOMMODATION</CaptionLabel>
    <StudioType x={82} y={278} size={91} start={7}>Room for<br/><span style={{color:c.red}}>your future.</span></StudioType>
    <svg width="1080" height="1920" style={{position:'absolute',inset:0}}><path d="M-50 1050C300 1310 950 1130 1140 835V1180C850 1450 230 1450-50 1230Z" fill="#F1D6BF" opacity=".6"/></svg>
    <div style={{position:'absolute',left:45,top:610,width:990,height:770}}>
      <div style={{position:'absolute',left:0,top:0,width:990,height:740,filter:'drop-shadow(0 16px 18px #081D3A12)'}}><Dormitory progress={progress(frame,12,76)}/></div>
      <div style={{position:'absolute',left:38,bottom:24,fontFamily:fonts.body,fontSize:20,letterSpacing:2.4,color:c.inkSoft}}>YOUR STUDENT SPACE / ILLUSTRATIVE MODEL</div>
    </div>
    <DrawSVG d="M92 1410C340 1390 668 1421 960 1387" start={49} end={68} width={4}/>
    <StudioType x={84} y={1450} size={146} start={42} color={c.red}>{campaign.annualAccommodation.toLocaleString('en-US')} <span style={{fontSize:42,color:c.navy,letterSpacing:0}}>RMB / YEAR</span></StudioType>
    <div style={{position:'absolute',left:89,top:1655,fontSize:24,fontFamily:fonts.body,color:c.inkSoft,opacity:progress(frame,64,75)}}>Accommodation only. Other expenses apply.</div>
    <SceneFooter/>
  </RevealWindow>;
};
export const AccommodationScene=Interactive.create({Component:AccommodationInner,layout:'absolute-fill',schema:{...Interactive.backgroundSchema}});
