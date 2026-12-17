import {colors as c} from '../styles/colors';

export const EditingTimeline=({progress=1}:{progress?:number})=><svg width="100%" height="100%" viewBox="0 0 600 155" fill="none">
  <rect x="4" y="4" width="592" height="143" rx="12" fill={c.navy}/><path d="M20 33H580" stroke="#60778C"/>
  {[0,1,2].map((r)=><g key={r}><rect x="21" y={47+r*28} width="36" height="18" rx="3" fill="#5A7185"/>{[0,1,2,3].map((i)=><rect key={i} x={73+i*120} y={47+r*28} width={108*Math.max(0,Math.min(1,progress*2-i*.2))} height="18" rx="3" fill={r===1?'#E82332':r===2?'#E6AC3D':'#AAC1CC'}/>)}</g>)}
  <path d={`M${75+progress*470} 25V137`} stroke="white" strokeWidth="2"/>
  <path d={`M${69+progress*470} 18H${81+progress*470}L${75+progress*470} 28Z`} fill="white"/>
</svg>;
