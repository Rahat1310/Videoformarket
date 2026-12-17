import {Interactive,useCurrentFrame} from 'remotion';
import {EditorialBackground} from '../components/EditorialBackground';
import {StudioType,FloatingSurface,CaptionLabel,SceneFooter,RevealWindow} from '../components/StudioType';
import {progress} from '../styles/motion';
import {campaign} from '../data/campaign';
import {colors as c} from '../styles/colors';
import {fonts} from '../styles/typography';

const EligibilityInner=()=>{
  const frame=useCurrentFrame();
  const p=progress(frame,18,48),left=460+(220-460)*p,right=460+(700-460)*p;
  return <RevealWindow kind="shutter"><EditorialBackground/>
    <CaptionLabel y={177}>AGE REQUIREMENT</CaptionLabel>
    <StudioType x={83} y={278} size={87} start={6}>Your next<br/>chapter.</StudioType>
    <StudioType x={78} y={557} size={174} width={912} plate tilt={-2} start={12}>{campaign.eligibility.minAge}–{campaign.eligibility.maxAge}</StudioType>
    <StudioType x={90} y={845} size={43} start={20} style={{letterSpacing:5}}>YEARS</StudioType>
    <FloatingSurface x={88} y={1001} width={904} height={279} start={18} tint="#EDF0E9" tilt={-1}>
      <svg width="904" height="279" viewBox="0 0 904 279">
        <rect x={left} y="67" width={right-left} height="88" rx="15" fill="#FFE0D4"/>
        <path d={`M${left} 158H${right}`} stroke={c.red} strokeWidth="7" strokeLinecap="round"/>
        {Array.from({length:21},(_,i)=>{const age=14+i,x=60+i*40,eligible=age>=18&&age<=30;return <g key={age}><path d={`M${x} ${i%2?104:89}V144`} stroke={eligible?c.navy:'#B8C0C0'} strokeWidth={i%2?2:3}/>{i%2===0&&<text x={x} y="202" textAnchor="middle" fontFamily={fonts.body} fontSize={age===18||age===30?32:20} fontWeight={age===18||age===30?700:500} fill={age===18||age===30?c.red:c.inkSoft}>{age}</text>}</g>;})}
        {[left,right].map((x,i)=><g key={i}><circle cx={x} cy="158" r="19" fill="#B71E32"/><circle cx={x} cy="153" r="19" fill="white" stroke={c.red} strokeWidth="4"/></g>)}
      </svg>
    </FloatingSurface>
    <FloatingSurface x={88} y={1395} width={904} height={248} start={43} tint="#FCE5D7" tilt={-2} style={{padding:'31px 32px'}}>
      <div style={{fontFamily:fonts.headline,fontSize:50,fontWeight:800,color:c.navy,letterSpacing:-2,lineHeight:1.2,whiteSpace:'pre-line'}}>{campaign.admissionClaim.replace(' ADMISSION','\nADMISSION')}</div>
      <svg width="89" height="89" viewBox="0 0 100 100" style={{position:'absolute',right:30,top:70}}><circle cx="50" cy="50" r="45" fill={c.red}/><path d="M27 52L43 68L75 34" fill="none" stroke="white" strokeWidth="5" pathLength="1" strokeDasharray="1" strokeDashoffset={1-progress(frame,55,69)}/></svg>
    </FloatingSurface><SceneFooter/>
  </RevealWindow>;
};
export const EligibilityScene=Interactive.create({Component:EligibilityInner,layout:'absolute-fill',schema:{...Interactive.backgroundSchema}});
