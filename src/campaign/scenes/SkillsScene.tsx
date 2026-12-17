import {interpolatePaths} from '@remotion/paths';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {EditorialBackground} from '../components/EditorialBackground';
import {KineticTypography} from '../components/KineticTypography';
import {DrawSVG} from '../components/DrawSVG';
import {DataVisualization} from '../illustrations/DataVisualization';
import {ShoppingStore} from '../illustrations/ShoppingStore';
import {InteriorRoom} from '../illustrations/InteriorRoom';
import {colors as c} from '../styles/colors';
import {fonts} from '../styles/typography';
import {clamp, out, progress} from '../styles/motion';
import {StudioType,SceneFooter} from '../components/StudioType';

const MorphingGeometry=()=>{
  const frame=useCurrentFrame();
  return <svg width="1080" height="1920" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
    <Interactive.Path name="Lens to graph to awning to blueprint" d={interpolatePaths(frame,[2,21,29,41,53,70],[
      'M540 820C650 820 740 910 740 1020C740 1130 650 1220 540 1220C430 1220 340 1130 340 1020C340 910 430 820 540 820',
      'M382 1091C405 1080 428 1069 452 1058C472 1062 491 1065 511 1068C532 1040 553 1012 574 984C600 970 627 956 653 941',
      'M382 1091C405 1080 428 1069 452 1058C472 1062 491 1065 511 1068C532 1040 553 1012 574 984C600 970 627 956 653 941',
      'M333 977C345 959 357 941 369 924C467 924 565 924 663 924C675 942 686 960 698 977C698 977 698 977 698 977',
      'M333 977C345 959 357 941 369 924C467 924 565 924 663 924C675 942 686 960 698 977C698 977 698 977 698 977',
      'M256 1255C352 1199 447 1144 543 1088C639 1144 735 1199 831 1255C735 1281 639 1307 543 1333C447 1307 352 1281 256 1255',
    ],{...clamp,easing:Easing.bezier(.65,0,.25,1)})} fill="none" stroke={c.red} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity={interpolate(frame,[0,28,29,41,47,52,53,70,79],[0,0,.8,.8,0,0,.8,.8,0],clamp)}/>
  </svg>;
};

const SkillWorkbench=()=>{
  const frame=useCurrentFrame();
  return <>
    <svg width="1080" height="1920" style={{position:'absolute',inset:0,pointerEvents:'none'}}>
      <path d="M118 1293H961M183 815V1321M909 815V1321" fill="none" stroke={c.navy} strokeWidth="1" opacity=".12"/>
      <path d="M153 1293H215M183 1263V1321M879 1293H941M909 1263V1321" fill="none" stroke={c.navy} strokeWidth="1" opacity=".25"/>
      <path d="M260 1255L543 1090L831 1255L543 1333Z" fill="none" stroke={c.red} strokeWidth="2" strokeDasharray="5 6" opacity={interpolate(frame,[48,60,77,86],[0,.65,.65,0],clamp)}/>
    </svg>
    {frame<44 && <Interactive.Div name="Analytical graph builds" style={{position:'absolute',left:208,top:770,width:650,height:502,
      translate:interpolate(frame,[3,19,30,44],['0px 65px','0px 0px','0px 0px','-45px 0px'],{...clamp,easing:out}),
      clipPath:`inset(0 ${interpolate(frame,[30,44],[0,100],{...clamp,easing:Easing.bezier(.65,0,.25,1)})}% 0 0)`,
      opacity:interpolate(frame,[4,10],[0,1],clamp),
    }}><DataVisualization progress={progress(frame,9,29)}/></Interactive.Div>}
    {frame>=30 && frame<67 && <Interactive.Div name="Chart becomes online storefront" style={{position:'absolute',left:212,top:770,width:650,height:502,
      clipPath:`inset(${interpolate(frame,[55,67],[0,100],{...clamp,easing:Easing.bezier(.65,0,.25,1)})}% 0 0 ${interpolate(frame,[30,42],[100,0],{...clamp,easing:Easing.bezier(.65,0,.25,1)})}%)`,
      translate:interpolate(frame,[30,42,55,67],['38px 0px','0px 0px','0px 0px','0px 48px'],{...clamp,easing:out}),
    }}><ShoppingStore progress={progress(frame,33,54)}/></Interactive.Div>}
    {frame>=54 && <Interactive.Div name="Blueprint room construction" style={{position:'absolute',left:197,top:780,width:685,height:576,
      clipPath:`inset(${interpolate(frame,[54,66],[100,0],{...clamp,easing:Easing.bezier(.65,0,.25,1)})}% 0 0 0)`,
      translate:interpolate(frame,[54,75],['0px 30px','0px 0px'],{...clamp,easing:Easing.bezier(.16,1,.3,1)}),
    }}><InteriorRoom progress={progress(frame,57,86)}/></Interactive.Div>}
    <MorphingGeometry/>
  </>;
};

const SkillsSceneInner=()=>{
  const frame=useCurrentFrame();
  return <>
    <EditorialBackground/>
    <div style={{position:'absolute',left:88,top:177,fontFamily:fonts.body,fontSize:25,fontWeight:600,letterSpacing:3.6,color:c.inkSoft}}>MAKE YOUR NEXT MOVE COUNT</div>
    <KineticTypography name="Learn a skill lead" revealStart={0} revealEnd={12} style={{left:83,top:280,fontSize:86,fontWeight:800,letterSpacing:-2,lineHeight:1.14,width:900,height:106}}>LEARN A</KineticTypography>
    <StudioType x={80} y={400} size={176} width={732} start={4} plate tilt={-2}>SKILL.</StudioType>
    <DrawSVG d="M88 680C260 672 456 696 711 668" start={13} end={27} width={4}/>
    <svg width="1080" height="1920" style={{position:'absolute',inset:0,pointerEvents:'none'}}><path d="M-60 1190C170 1370 749 1425 1137 1118L1160 1450C610 1640 56 1390-60 1320Z" fill="#F4D5C1" opacity=".55"/></svg>
    <SkillWorkbench/>
    <KineticTypography name="Build your lead" revealStart={17} revealEnd={31} style={{left:88,top:1400,fontSize:71,fontWeight:800,letterSpacing:-1.8,lineHeight:1.15,width:900,height:92}}>BUILD YOUR</KineticTypography>
    <KineticTypography name="Future word reveal" revealStart={25} revealEnd={41} style={{left:76,top:1490,fontSize:170,fontWeight:800,letterSpacing:-5,lineHeight:1.12,color:'#E82332',width:930,height:201}}>FUTURE.</KineticTypography>
    <SceneFooter/>
    <svg width="1080" height="1920" style={{position:'absolute',inset:0,pointerEvents:'none'}}><path d="M866 1536L900 1536L900 1570M900 1536L856 1580" fill="none" stroke={c.navy} strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={1-progress(frame,72,88)}/></svg>
  </>;
};
export const SkillsScene=Interactive.create({Component:SkillsSceneInner,layout:'absolute-fill',schema:{...Interactive.backgroundSchema}});
