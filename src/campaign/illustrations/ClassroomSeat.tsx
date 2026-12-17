import {useMaterial} from './Materials';

export const ClassroomSeat=({occupied=0}:{occupied?:number})=>{
  const m=useMaterial();
  return <svg width="100%" height="100%" viewBox="0 0 250 280" fill="none">{m.defs}
    <ellipse cx="128" cy="255" rx="100" ry="14" fill="#081D3A" opacity=".08"/>
    <path d="M57 119L151 93L180 111V191L85 219L57 200Z" fill={m.blue} stroke="#8399A3" strokeWidth="2"/>
    <path d="M57 119L85 138V219L57 200Z" fill="#7A94A2"/>
    <path d="M85 138L180 111V191L85 219Z" fill={m.navy}/>
    <path d="M66 187L153 162L195 187L107 213Z" fill={m.blue} stroke="#8CA6B1" strokeWidth="2"/>
    <path d="M71 197V245M106 213V262M188 191V241" stroke="#79919D" strokeWidth="6"/>
    <g opacity={occupied} transform={`translate(0 ${-24*(1-occupied)})`}>
      <path d="M84 155C85 111 150 100 171 144L173 187L107 208L84 185Z" fill={m.peach}/>
      <path d="M105 199L106 231L151 243M150 188V221L192 235" stroke="#263E55" strokeWidth="15" strokeLinecap="round"/>
      <ellipse cx="123" cy="91" rx="26" ry="30" fill="#DCA68A"/>
      <path d="M98 87C97 47 159 49 149 87L138 72L125 76L105 71Z" fill={m.navy}/>
    </g>
    <path d="M89 169L183 142L232 171L136 199Z" fill={m.ivory} stroke="#B8BDB7" strokeWidth="2"/>
    <path d="M136 199V205L232 177V171" fill="#B8C0BB"/>
    <path d="M221 179V249" stroke="#8A9EA5" strokeWidth="5"/>
    <path d="M141 173L174 164L193 175L161 185Z" fill={m.red}/>
  </svg>;
};
