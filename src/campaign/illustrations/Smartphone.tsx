import {campaign} from '../data/campaign';
import {colors as c} from '../styles/colors';
import {useMaterial} from './Materials';

export const WhatsAppMark=({size=58,color='#FAF8F3'}:{size?:number;color?:string})=><svg width={size} height={size} viewBox="0 0 64 64" fill="none"><path d="M54 30A23 23 0 0 1 20 50L8 54L12 42A23 23 0 1 1 54 30Z" stroke={color} strokeWidth="3.5"/><path d="M23 18C19 18 17 24 20 31C23 38 29 43 36 44C42 45 46 40 44 37L37 34L33 37C29 36 26 33 25 29L28 26L25 19Z" fill={color}/></svg>;

export const Smartphone=({typed='',sent=0,cursor=true}:{typed?:string;sent?:number;cursor?:boolean})=>{
  const m=useMaterial();
  return <svg width="100%" height="100%" viewBox="0 0 510 690" fill="none">{m.defs}
    <rect x="57" y="17" width="396" height="650" rx="53" fill="#97A7B4" stroke="#4A6174" strokeWidth="2"/>
    <rect x="48" y="12" width="396" height="650" rx="53" fill={m.navy}/>
    <path d="M78 26Q57 42 57 82V600" stroke="white" strokeWidth="2" opacity=".45"/>
    <rect x="60" y="25" width="372" height="623" rx="42" fill={m.ivory}/>
    <rect x="173" y="36" width="144" height="26" rx="13" fill={c.navy}/>
    <text x="85" y="59" fontFamily="Inter" fontSize="13" fill={c.navy}>9:41</text><path d="M380 49H397M380 54H393M380 59H389" stroke={c.navy} strokeWidth="2"/>
    <path d="M61 88H431V171H61Z" fill="#EBEFE7"/><path d="M87 118L76 129L87 140" stroke={c.navy} strokeWidth="3"/>
    <circle cx="118" cy="127" r="21" fill={m.navy}/><path d="M106 124L118 118L130 124L118 130ZM111 128V134L118 138L125 134V128" fill={c.ivory}/>
    <text x="150" y="122" fontFamily="Inter" fontWeight="600" fontSize="18" fill={c.navy}>Study Abroad</text><text x="150" y="144" fontFamily="Inter" fontSize="13" fill={c.inkSoft}>Business account</text>
    <path d="M88 225H330V306H104L88 320Z" fill="white" stroke="#E1E4DD"/>
    <text x="106" y="253" fontFamily="Inter" fontSize="16" fill={c.navy}>Your next chapter</text><text x="106" y="279" fontFamily="Inter" fontSize="16" fill={c.navy}>starts with a message.</text>
    <g opacity={sent} transform={`translate(0 ${35*(1-sent)})`}>
      <path d="M209 351H397V420L382 409H209Z" fill={m.navy}/>
      <text x="228" y="387" fontFamily="Sora" fontSize="24" fontWeight="800" fill="white">{campaign.message}</text>
      <path d="M357 400L362 405L370 395M365 400L370 405L378 395" stroke={c.gold} strokeWidth="1.7"/>
    </g>
    <rect x="78" y="572" width="281" height="50" rx="25" fill="white" stroke="#CBD2CB"/>
    <text x="98" y="604" fontFamily="Inter" fontSize="21" fontWeight="500" fill={typed?c.navy:c.inkSoft}>{sent>.5?'Message':typed||'Message'}</text>
    {cursor&&sent<.5&&<path d={`M${100+typed.length*14} 583V611`} stroke={c.red} strokeWidth="2"/>}
    <circle cx="391" cy="597" r="25" fill={m.red}/><path d="M381 585L405 597L381 609L385 597Z" fill="white"/>
    <path d="M189 634H304" stroke={c.navy} strokeWidth="4" strokeLinecap="round"/>
  </svg>;
};
