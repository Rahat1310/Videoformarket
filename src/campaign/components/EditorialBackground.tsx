import {AbsoluteFill,useCurrentFrame} from 'remotion';
import {colors as c} from '../styles/colors';

export const EditorialBackground = ({dark = false, grid = false}: {dark?: boolean; grid?: boolean}) => {
  const frame=useCurrentFrame(),drift=Math.sin(frame/70)*22;
  return <>
  <AbsoluteFill style={{backgroundColor: dark ? c.navy : c.ivory}} />
  <svg width="1080" height="1920" style={{position:'absolute', inset:0, pointerEvents:'none'}}>
    <path d={`M1080 ${680+drift}C690 900 1170 1330 685 1640C448 1790 500 1940 1080 2030Z`} fill={dark?'#17334F':'#F7E4D9'} opacity={dark?.7:.52}/>
    <path d={`M1080 ${727+drift}C768 960 1200 1360 735 1665C578 1770 541 1850 665 1950`} fill="none" stroke={dark?'#31506B':'#E5C9B6'} strokeWidth="1.5" opacity=".6"/>
    <path d="M-30-20H440C380 72 218 17 191 171C164 319 64 347-30 369Z" fill={dark?'#24415C':'#F2D8C7'} opacity={dark?.24:.38}/>
    <defs>
      <filter id="paper-texture"><feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" stitchTiles="stitch" seed="23"/><feColorMatrix type="saturate" values="0"/></filter>
      <pattern id="drawing-grid" width="72" height="72" patternUnits="userSpaceOnUse"><path d="M72 0H0V72" fill="none" stroke={dark ? '#fff' : c.navy} strokeWidth="1" opacity="0.065"/></pattern>
    </defs>
    {grid && <rect width="1080" height="1920" fill="url(#drawing-grid)"/>}
    <rect width="1080" height="1920" filter="url(#paper-texture)" opacity={dark ? 0.035 : 0.047} style={{mixBlendMode:dark?'screen':'multiply'}}/>
  </svg>
</>;
};
