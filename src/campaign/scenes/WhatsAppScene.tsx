import {Interactive,interpolate,useCurrentFrame} from 'remotion';
import {EditorialBackground} from '../components/EditorialBackground';
import {BrandLogo} from '../components/BrandLogo';
import {StudioType,FloatingSurface,RevealWindow} from '../components/StudioType';
import {DrawSVG} from '../components/DrawSVG';
import {Smartphone,WhatsAppMark} from '../illustrations/Smartphone';
import {campaign} from '../data/campaign';
import {clamp,out,progress} from '../styles/motion';
import {fonts} from '../styles/typography';
import {colors as c} from '../styles/colors';

const WhatsAppInner=()=>{
  const frame=useCurrentFrame();
  const count=Math.floor(interpolate(frame,[22,49],[0,campaign.message.length],clamp));
  const sent=progress(frame,53,63);
  const focus=interpolate(frame,[0,24,52,80],[0,48,48,0],{...clamp,easing:out});
  return <RevealWindow kind="ruler"><EditorialBackground/>
    <FloatingSurface x={78} y={142} width={355} height={247} tint="#FFFFFF" start={0} tilt={-2} style={{borderRadius:17,boxShadow:'0 3px 0 #D0C8BC,0 15px 26px #081D3A0D'}}><div style={{position:'absolute',left:0,top:0}}><BrandLogo width={355}/></div></FloatingSurface>
    <div style={{position:'absolute',left:492,top:213,fontFamily:fonts.body,fontSize:25,lineHeight:1.55,color:c.inkSoft,opacity:progress(frame,6,17)}}>{campaign.motto[0]}<br/>{campaign.motto[1]}</div>
    <StudioType x={84} y={458} size={78} start={7}>FREE PROFILE</StudioType>
    <StudioType x={80} y={565} size={82} width={917} plate tilt={-2} start={12}>ASSESSMENT</StudioType>
    <StudioType x={89} y={752} size={33} start={17} weight={500} style={{letterSpacing:-.5}}>One message. Your next chapter.</StudioType>
    <DrawSVG d="M92 888C228 814 326 925 264 1045C196 1182 272 1287 466 1298" start={19} end={48} width={4}/>
    <div style={{position:'absolute',left:449,top:841-focus+Math.sin(frame/42)*1.5,width:510,height:690,opacity:progress(frame,8,19),translate:`${52*(1-progress(frame,8,31))}px ${72*(1-progress(frame,8,31))}px`,transform:`perspective(1400px) rotateY(${-12*(1-progress(frame,8,31))-4}deg) rotateZ(${7-2*sent}deg)`,filter:'drop-shadow(15px 24px 21px #081D3A20)'}}>
      <Smartphone typed={campaign.message.slice(0,count)} sent={sent} cursor={Math.floor(frame/8)%2===0}/>
    </div>
    <FloatingSurface x={88} y={1016} width={420} height={161} start={25} tilt={-5} tint="#081D3A" style={{background:'linear-gradient(125deg,#27435F,#081D3A)',border:'1px solid #7690A5',borderRadius:12,padding:'24px 29px',boxShadow:'0 4px 0 #041329,0 18px 27px #081D3A20'}}>
      <div style={{fontFamily:fonts.body,fontSize:18,letterSpacing:3,color:'#AAC1CC',marginBottom:10}}>TYPE & SEND</div><div style={{fontSize:48,fontWeight:800,letterSpacing:.4,color:c.ivory}}>{campaign.message} <span style={{color:c.gold}}>↗</span></div>
    </FloatingSurface>
    <div style={{position:'absolute',left:0,right:0,top:1411,bottom:0,background:'linear-gradient(155deg,#15304D,#081D3A 65%)',boxShadow:'0 -4px 0 #E82332',translate:`0px ${100*(1-progress(frame,33,51))}px`,opacity:progress(frame,33,43)}}/>
    <div style={{position:'absolute',left:88,top:1460,display:'flex',alignItems:'center',gap:17,opacity:progress(frame,43,54)}}><WhatsAppMark size={54}/><div style={{fontSize:37,fontWeight:600,color:c.ivory}}>WhatsApp Now</div><svg width="52" height="40" viewBox="0 0 52 40" style={{marginLeft:268}}><path d="M2 20H47M30 3L47 20L30 37" stroke={c.ivory} strokeWidth="3" fill="none"/></svg></div>
    <StudioType x={83} y={1542} size={75} start={47} color={c.ivory} style={{letterSpacing:-1,whiteSpace:'nowrap'}}><span style={{display:'inline-block',marginRight:18}}>{campaign.whatsappDisplay.split(' ')[0]}</span>{campaign.whatsappDisplay.split(' ').slice(1).join(' ')}</StudioType>
    <div style={{position:'absolute',left:88,top:1681,fontFamily:fonts.body,fontSize:23,letterSpacing:1,color:'#B7C6D4',opacity:progress(frame,51,63)}}>{campaign.intake} INTAKE <span style={{color:'#FF8A77',margin:'0 18px'}}>•</span> LIMITED SEATS</div>
    <div style={{position:'absolute',left:88,right:88,top:1757,height:1,backgroundColor:'#43576C'}}/>
    <div style={{position:'absolute',left:88,top:1790,fontFamily:fonts.body,fontSize:23,letterSpacing:3,color:'#A8BBCA'}}>YOUR NEXT LINE STARTS HERE.</div>
  </RevealWindow>;
};
export const WhatsAppScene=Interactive.create({Component:WhatsAppInner,layout:'absolute-fill',schema:{...Interactive.backgroundSchema}});
