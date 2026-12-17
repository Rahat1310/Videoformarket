import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {EditorialBackground} from '../components/EditorialBackground';
import {DrawSVG} from '../components/DrawSVG';
import {Certificate} from '../illustrations/Certificate';
import {BakedCameraJourney} from '../three/BakedArt';
import {ShoppingStore} from '../illustrations/ShoppingStore';
import {DataVisualization} from '../illustrations/DataVisualization';
import {ArchitecturalRuler} from '../illustrations/ArchitecturalRuler';
import {colors as c} from '../styles/colors';
import {clamp, out, physical, progress} from '../styles/motion';
import {StudioType,SceneFooter} from '../components/StudioType';

const HookSceneInner = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  return <>
    <EditorialBackground/>
    <Interactive.Div name="Hook editorial label" style={{position:'absolute',left:88,top:177,fontFamily:'Inter',fontSize:25,fontWeight:600,letterSpacing:3.6,color:'#5B6876',clipPath:`inset(0 ${100*(1-progress(frame,0,12))}% 0 0)`}}>YOUR NEXT CHAPTER STARTS HERE</Interactive.Div>
    <StudioType x={83} y={280} size={150} start={-12}>AFTER</StudioType>
    <StudioType x={80} y={466} size={205} width={724} plate tilt={-3.5} start={-10}>SSC<span style={{color:'#FFE9DF'}}>?</span></StudioType>
    <div style={{position:'absolute',left:88,top:776,width:660,height:151,overflow:'hidden'}}>
      <Interactive.Div name="Next move question" style={{fontFamily:'Sora',fontSize:55,fontWeight:700,letterSpacing:-2,lineHeight:1.17,
        translate:interpolate(frame,[7,22],['0px 155px','0px 0px'],{...clamp,easing:Easing.bezier(.16,1,.3,1)}),
      }}>What’s your<br/>next move?</Interactive.Div>
    </div>
    <DrawSVG d="M820 431C913 315 1032 430 928 521C892 554 870 559 870 607" start={5} end={30}/>
    <svg width="1080" height="1920" style={{position:'absolute',inset:0}}><circle cx="869" cy="647" r={4*physical(frame,29,fps,23)} fill={c.red}/></svg>
    <DrawSVG d="M787 767C1048 819 1006 1073 899 1210C796 1340 691 1341 705 1478C721 1611 435 1656 213 1558" start={12} end={53}/>
    <Interactive.Div name="Perspective SSC certificate" style={{position:'absolute',left:158,top:948,width:687,height:489,
      translate:interpolate(frame,[0,24],['90px 130px','0px 0px'],{...clamp,easing:Easing.bezier(.16,1,.3,1)}),
      rotate:interpolate(frame,[0,24],['-22deg','-10deg'],{...clamp,easing:Easing.bezier(.16,1,.3,1)}),
      scale:interpolate(frame,[0,24],[.88,1],{...clamp,easing:Easing.bezier(.16,1,.3,1),output:'perceptual-scale'}),
      opacity:interpolate(frame,[0,8],[.6,1],{...clamp}),
      transform:`perspective(1300px) rotateX(${interpolate(frame,[0,24],[24,0],{...clamp,easing:out})}deg)`,filter:'drop-shadow(0 14px 17px #081D3A12)',
    }}><Certificate/></Interactive.Div>
    <Interactive.Div name="Storefront career object" style={{position:'absolute',left:742,top:906,width:252,height:195,
      translate:interpolate(frame,[18,38],['95px -30px','0px 0px'],{...clamp,easing:Easing.bezier(.16,1,.3,1)}),
      rotate:interpolate(frame,[18,38],['24deg','10deg'],{...clamp,easing:Easing.bezier(.16,1,.3,1)}),
      opacity:interpolate(frame,[18,23],[0,1],{...clamp}),filter:'drop-shadow(0 9px 8px #081D3A15)',
    }}><ShoppingStore progress={progress(frame,22,46)}/></Interactive.Div>
    <Interactive.Div name="Generated data career object" style={{position:'absolute',left:681,top:1423,width:282,height:218,
      translate:interpolate(frame,[24,43],['40px 85px','0px 0px'],{...clamp,easing:Easing.bezier(.16,1,.3,1)}),
      rotate:interpolate(frame,[24,43],['-7deg','7deg'],{...clamp,easing:Easing.bezier(.16,1,.3,1)}),
      opacity:interpolate(frame,[24,29],[0,1],{...clamp}),filter:'drop-shadow(0 9px 8px #081D3A15)',
    }}><DataVisualization progress={progress(frame,27,55)}/></Interactive.Div>
    <Interactive.Div name="Architectural ruler career object" style={{position:'absolute',left:145,top:1534,width:300,height:120,
      translate:interpolate(frame,[29,48],['-100px 25px','0px 0px'],{...clamp,easing:Easing.bezier(.16,1,.3,1)}),
      rotate:interpolate(frame,[29,48],['0deg','-17deg'],{...clamp,easing:Easing.spring({damping:20,stiffness:160})}),
      opacity:interpolate(frame,[29,34],[0,1],{...clamp}),
    }}><ArchitecturalRuler/></Interactive.Div>
    <Interactive.Div name="Journey summary caption" style={{position:'absolute',left:88,top:1659,fontFamily:'Inter',fontSize:25,fontWeight:600,letterSpacing:3.6,color:'#E82332',clipPath:`inset(0 ${100*(1-progress(frame,40,55))}% 0 0)`}}>EDUCATION → SKILLS → POSSIBILITY</Interactive.Div>
    <SceneFooter/>
    <BakedCameraJourney/>
  </>;
};
export const HookScene=Interactive.create({Component:HookSceneInner,layout:'absolute-fill',schema:{...Interactive.backgroundSchema}});
