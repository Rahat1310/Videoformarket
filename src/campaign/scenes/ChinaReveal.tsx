import {CanvasImage,Interactive,staticFile,useCurrentFrame} from 'remotion';
import {EditorialBackground} from '../components/EditorialBackground';
import {StudioType,FloatingSurface,CaptionLabel,SceneFooter,RevealWindow} from '../components/StudioType';
import {TravelMap} from '../illustrations/TravelMap';
import {Pagoda} from '../illustrations/Pagoda';
import {DrawSVG} from '../components/DrawSVG';
import {campaign} from '../data/campaign';
import {progress} from '../styles/motion';
import {fonts} from '../styles/typography';

const ChinaInner=()=>{
  const frame=useCurrentFrame();
  return <RevealWindow kind="window"><EditorialBackground grid/>
    <CaptionLabel y={177}>YOUR INTERNATIONAL CHAPTER</CaptionLabel>
    <StudioType x={88} y={278} size={60} start={6}>STUDY DIPLOMA IN</StudioType>
    <StudioType x={78} y={390} size={172} width={910} plate tilt={-2.5} start={10}>CHINA</StudioType>
    <div style={{position:'absolute',left:4,top:680,width:783,height:470,filter:'drop-shadow(0 12px 15px #081D3A12)'}}><TravelMap progress={progress(frame,8,65)}/></div>
    <div style={{position:'absolute',left:68,top:1135,width:221,height:300,opacity:.45,translate:`0px ${15*(1-progress(frame,25,50))}px`}}><Pagoda/></div>
    <DrawSVG d="M758 852C993 850 1019 1004 931 1100C863 1174 752 1163 688 1216" start={32} end={65} width={4}/>
    <FloatingSurface x={312} y={1055} width={651} height={455} start={21} tint="#F9EFE3" tilt={-5} style={{borderRadius:10,padding:18}}>
      <CanvasImage name="Original Quanzhou campus photograph" src={staticFile(campaign.campus)} style={{width:'100%',height:358,objectFit:'cover',borderRadius:2}}/>
      <div style={{fontFamily:fonts.body,fontSize:19,letterSpacing:1.7,marginTop:17,color:'#5B6876'}}>QUANZHOU, FUJIAN / YOUR NEXT CAMPUS</div>
    </FloatingSurface>
    <FloatingSurface x={83} y={1260} width={282} height={193} start={54} tint="#FFF4E8" tilt={-9} style={{borderRadius:8,border:'2px solid #E82332',boxShadow:'0 4px 0 #C3AA97,0 20px 24px #081D3A1A'}}>
      <div style={{position:'absolute',inset:8,border:'1px solid #E82332',textAlign:'center',paddingTop:14,color:'#E82332'}}><div style={{fontSize:20,fontFamily:fonts.body,letterSpacing:4}}>NEXT INTAKE</div><div style={{fontSize:45,fontWeight:800,lineHeight:1.15,marginTop:8}}>{campaign.intake.split(' ')[0]}</div><div style={{fontSize:49,fontWeight:800,lineHeight:1.1}}>{campaign.intake.split(' ')[1]}</div></div>
    </FloatingSurface>
    <StudioType x={88} y={1545} size={40} start={26} lineHeight={1.25}>{campaign.college.replace(' Vocational','\nVocational').split('\n').map((s,i)=><span key={s}>{i>0&&<br/>}{s}</span>)}</StudioType>
    <CaptionLabel y={1670}>{campaign.location.toUpperCase()}</CaptionLabel><SceneFooter/>
  </RevealWindow>;
};
export const ChinaReveal=Interactive.create({Component:ChinaInner,layout:'absolute-fill',schema:{...Interactive.backgroundSchema}});
