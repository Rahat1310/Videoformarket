import {Interactive,useCurrentFrame} from 'remotion';
import {EditorialBackground} from '../components/EditorialBackground';
import {StudioType,CaptionLabel,SceneFooter,RevealWindow} from '../components/StudioType';
import {ClassroomSeat} from '../illustrations/ClassroomSeat';
import {progress} from '../styles/motion';
import {campaign} from '../data/campaign';
import {colors as c} from '../styles/colors';

const UrgencyInner=()=>{
  const frame=useCurrentFrame();
  return <RevealWindow kind="ruler"><EditorialBackground/>
    <CaptionLabel y={177}>MAKE YOUR NEXT MOVE</CaptionLabel>
    <StudioType x={80} y={278} size={125} start={4}>LIMITED<br/><span style={{color:c.red}}>SEATS.</span></StudioType>
    <StudioType x={87} y={662} size={43} start={10} style={{letterSpacing:0}}>{campaign.intake} INTAKE</StudioType>
    {Array.from({length:6},(_,i)=>{
      const x=76+(i%3)*299,y=827+Math.floor(i/3)*386;
      const occupied=[0,2,3,4].includes(i)?progress(frame,13+i*4,24+i*4):0;
      return <div key={i} style={{position:'absolute',left:x,top:y,width:285,height:319,opacity:progress(frame,5+i*2,13+i*2),translate:`0px ${25*(1-progress(frame,5+i*2,18+i*2))}px`}}><ClassroomSeat occupied={occupied}/></div>;
    })}
    <SceneFooter/>
  </RevealWindow>;
};
export const UrgencyScene=Interactive.create({Component:UrgencyInner,layout:'absolute-fill',schema:{...Interactive.backgroundSchema}});
