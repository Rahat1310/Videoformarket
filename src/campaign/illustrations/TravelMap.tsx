import countries from '../data/map-paths.json';
import {colors as c} from '../styles/colors';

export const TravelMap = ({progress=1}:{progress?:number}) => {
  const t=Math.max(0,Math.min(1,progress)),q=1-t;
  const x=q*q*q*151+3*q*q*t*175+3*q*t*t*330+t*t*t*380;
  const y=q*q*q*263+3*q*q*t*132+3*q*t*t*138+t*t*t*257;
  const dx=3*q*q*(175-151)+6*q*t*(330-175)+3*t*t*(380-330);
  const dy=3*q*q*(132-263)+6*q*t*(138-132)+3*t*t*(257-138);
  const angle=Math.atan2(dy,dx)*180/Math.PI+90;
  return <svg viewBox="0 0 650 390" width="100%" height="100%" fill="none">
  <defs><clipPath id="regional-map"><rect width="650" height="390"/></clipPath></defs>
  <g clipPath="url(#regional-map)">
    {countries.map(country=><path key={country.name} d={country.d} fill={country.name==='China'?'#CBD7D9':country.name==='Bangladesh'?c.red:'#E9E9E1'} stroke={c.ivory} strokeWidth="2"/>)}
    <path d="M151 263C175 132 330 138 380 257" stroke={c.red} strokeWidth="3" pathLength="1" strokeDasharray="1" strokeDashoffset={1-t}/>
    <circle cx="151" cy="263" r="6" fill={c.red}/><circle cx="380" cy="257" r="7" fill={c.red}/>
    <circle cx="380" cy="257" r="14" stroke={c.red}/>
    <text x="56" y="300" fill={c.navy} fontFamily="Inter" fontSize="17" fontWeight="600">BANGLADESH</text>
    <text x="322" y="129" fill={c.navy} fontFamily="Inter" fontSize="22" fontWeight="600" letterSpacing="5">CHINA</text>
    <text x="400" y="270" fill={c.red} fontFamily="Inter" fontSize="17" fontWeight="600">QUANZHOU</text>
    <g transform={`translate(${x} ${y}) rotate(${angle})`}><path d="M0-23L6-5L31 6L30 12L7 7L6 24L13 30V34L0 30L-13 34V30L-6 24L-7 7L-30 12L-31 6L-6-5Z" fill={c.navy} stroke={c.ivory} strokeWidth="1.5"/></g>
  </g>
</svg>;
};
