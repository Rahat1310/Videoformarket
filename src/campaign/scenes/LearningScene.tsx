import {Interactive,useCurrentFrame} from 'remotion';
import {EditorialBackground} from '../components/EditorialBackground';
import {StudioType,CaptionLabel,SceneFooter,RevealWindow} from '../components/StudioType';
import {DrawSVG} from '../components/DrawSVG';
import {Workstation} from '../illustrations/Workstation';
import {Camera} from '../illustrations/Camera';
import {ArchitecturalRuler} from '../illustrations/ArchitecturalRuler';
import {progress} from '../styles/motion';
import {colors as c} from '../styles/colors';

const LearningInner=()=>{
  const frame=useCurrentFrame();
  return <RevealWindow kind="window"><EditorialBackground dark/>
    <CaptionLabel y={177} dark>LEARN BY DOING</CaptionLabel>
    <StudioType x={81} y={286} size={124} start={6} color={c.ivory}>Practical<br/><span style={{color:'#FFBBA7'}}>skills.</span></StudioType>
    <StudioType x={90} y={622} size={40} start={15} color={c.ivory} style={{letterSpacing:1}}>REAL-WORLD LEARNING</StudioType>
    <DrawSVG d="M89 720C326 689 553 747 826 700" start={19} end={36} color="#FFBBA7" width={4}/>
    <svg width="1080" height="1920" style={{position:'absolute',inset:0}}><path d="M-100 1200C310 1450 860 1460 1170 1010V1320C760 1660 260 1570-100 1440Z" fill="#244560"/></svg>
    <div style={{position:'absolute',left:28,top:770,width:1024,height:770}}>
      <div style={{position:'absolute',left:0,top:0,width:1024,height:760,filter:'drop-shadow(0 16px 12px #081D3A1A)'}}><Workstation progress={progress(frame,21,53)}/></div>
    </div>
    <div style={{position:'absolute',left:729,top:1359,width:282,height:218,rotate:'8deg',translate:`${40*(1-progress(frame,28,49))}px 0px`,opacity:progress(frame,28,40),filter:'drop-shadow(0 18px 13px #00000025)'}}><Camera ringRotation={15*(1-progress(frame,29,55))}/></div>
    <div style={{position:'absolute',left:72,top:1450,width:292,height:122,rotate:'-14deg',opacity:progress(frame,32,46),filter:'drop-shadow(0 18px 13px #00000020)'}}><ArchitecturalRuler/></div>
    <DrawSVG d="M380 1549C499 1648 715 1630 812 1554" start={37} end={65} color="#FFBBA7" width={4}/>
    <SceneFooter dark/>
  </RevealWindow>;
};
export const LearningScene=Interactive.create({Component:LearningInner,layout:'absolute-fill',schema:{...Interactive.backgroundSchema}});
