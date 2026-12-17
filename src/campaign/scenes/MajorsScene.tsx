import {Interactive,interpolate,useCurrentFrame} from 'remotion';
import {EditorialBackground} from '../components/EditorialBackground';
import {StudioType,CaptionLabel,SceneFooter,RevealWindow} from '../components/StudioType';
import {ShoppingStore} from '../illustrations/ShoppingStore';
import {DataVisualization} from '../illustrations/DataVisualization';
import {InteriorRoom} from '../illustrations/InteriorRoom';
import {Camera} from '../illustrations/Camera';
import {EditingTimeline} from '../illustrations/EditingTimeline';
import {campaign} from '../data/campaign';
import {progress,clamp} from '../styles/motion';
import {GlyphReveal} from '../components/GlyphReveal';
import {colors as c} from '../styles/colors';
import {fonts} from '../styles/typography';

const MajorTile=({index}:{index:number})=>{
  const frame=useCurrentFrame();
  const local=frame-index*53;
  const gather=progress(frame,212,240);
  const active=local>=0&&local<53;
  const focus=frame>=212?1-gather:interpolate(local,[-1,9,43,53],[0,1,1,0],clamp);
  const stage=frame>=212?1-gather:focus;
  const gx=index%2?565:80,gy=(index<2?620:1155)+(index%2?-15:12);
  const x=interpolate(stage,[0,1],[gx,120]);
  const y=interpolate(stage,[0,1],[gy,610]);
  const width=interpolate(stage,[0,1],[435,840]);
  const height=interpolate(stage,[0,1],[502,1000]);
  const art=interpolate(stage,[0,1],[440,900]);
  const subject=campaign.majors[index].toUpperCase().replace(' TECHNOLOGY','\nTECHNOLOGY').replace(' ART','\nART').replace(' &','\n&');
  const draw=frame>=212?1:active?progress(local,4,29):1;
  const tints=['#FFD3BE','#C7DBDD','#EFDBB9','#EAC3BB'];
  const opacity=frame>=212?interpolate(gather,[0,1],[index===3?1:.12,1]):active?1:.15;
  return <Interactive.Div name="Subject focus choreography" style={{position:'absolute',left:x,top:y,width,height,zIndex:active?5:frame>=212&&index===3?4:index,boxSizing:'border-box',border:'2px solid #FFFFFFC0',borderRadius:index%2?'65px 22px 50px 20px':'22px 65px 20px 50px',background:`linear-gradient(135deg,#FFF5E9,${tints[index]})`,boxShadow:'0 3px 0 #D9BDA9,0 7px 0 #CCAF9D,0 28px 40px #081D3A1A',opacity,transform:`perspective(1500px) rotateX(${7*stage}deg) rotateY(${-6*stage}deg) rotateZ(${(index%2?1:-1)*(4-stage*2)}deg)`,overflow:'hidden'}}>
    <svg width="100%" height="100%" viewBox="0 0 840 1000" preserveAspectRatio="none" style={{position:'absolute',inset:0}}><path d="M840 100C190 300 1000 670 200 1000H840Z" fill={tints[index]} opacity=".6"/><path d="M840 200C350 400 950 750 420 1000" fill="none" stroke="#FFFFFF" opacity=".5" strokeWidth="2"/></svg>
    <div style={{position:'absolute',left:29,top:23,fontFamily:fonts.body,fontSize:interpolate(stage,[0,1],[24,31]),fontWeight:700,letterSpacing:3,color:c.red}}>0{index+1}</div>
    <div style={{position:'absolute',left:(width-art)/2,top:interpolate(stage,[0,1],[36,50]),width:art,height:art*.8,transform:`translateY(${Math.sin(frame/30+index)*3*stage}px)`}}>
      {index===0?<ShoppingStore progress={draw}/>:index===1?<DataVisualization progress={draw}/>:index===2?<InteriorRoom progress={draw}/>:<Camera assembly={draw} ringRotation={-35*(1-draw)} shutter={frame>=212?0:active?interpolate(local,[31,35,39,44],[0,1,1,0],clamp):0}/>}
    </div>
    {index===3&&<div style={{position:'absolute',left:width*.11,top:height*.61,width:width*.78,height:height*.13,opacity:frame>=212?0:active?progress(local,38,47):0,translate:`0px ${20*(1-progress(local,38,47))}px`}}><EditingTimeline progress={progress(local,40,52)}/></div>}
    <div style={{position:'absolute',left:30,right:18,top:interpolate(stage,[0,1],[355,790]),fontFamily:fonts.headline,fontSize:interpolate(stage,[0,1],[33,53]),fontWeight:800,letterSpacing:-1.3,lineHeight:1.16,color:c.navy,whiteSpace:'pre-line',opacity:active?interpolate(local,[25,34,42,49],[1,.63,.63,1],clamp):1,textShadow:'0 1px 0 #FFFFFF,0 2px 0 #081D3A16,0 9px 12px #081D3A0C'}}>{active?<GlyphReveal start={index*53+6}>{subject}</GlyphReveal>:subject}</div>
    <div style={{position:'absolute',left:0,right:0,top:0,bottom:0,pointerEvents:'none',background:'linear-gradient(115deg,transparent 35%,#FFFFFF38 50%,transparent 65%)',transform:`translateX(${interpolate(local,[15,39],[-120,130],clamp)}%)`}}/>
  </Interactive.Div>;
};

const MajorsInner=()=> <RevealWindow kind="ink"><EditorialBackground/>
  <CaptionLabel y={177}>FIND THE SKILL THAT MOVES YOU</CaptionLabel>
  <StudioType x={83} y={280} size={80} start={6}><span style={{color:c.red,display:'inline-block',marginRight:18}}>4</span>SKILL-BASED<br/>MAJORS</StudioType>
  <MajorTile index={0}/><MajorTile index={1}/><MajorTile index={2}/><MajorTile index={3}/>
  <SceneFooter/>
</RevealWindow>;
export const MajorsScene=Interactive.create({Component:MajorsInner,layout:'absolute-fill',schema:{...Interactive.backgroundSchema}});
