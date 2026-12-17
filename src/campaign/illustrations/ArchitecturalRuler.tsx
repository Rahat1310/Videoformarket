import {colors as c} from '../styles/colors';

export const ArchitecturalRuler = () => <svg viewBox="0 0 300 120" width="100%" height="100%" fill="none">
  <path d="M20 94L280 20V94Z" fill={c.gold} stroke={c.navy} strokeWidth="2.5"/>
  <path d="M93 79L248 36V79Z" fill={c.ivory} stroke={c.navy} strokeWidth="2"/>
  {Array.from({length:16},(_,i)=><path key={i} d={`M${36+i*15} 94v-${i%5===0?15:8}`} stroke={c.navy} strokeWidth="2"/>)}
</svg>;
