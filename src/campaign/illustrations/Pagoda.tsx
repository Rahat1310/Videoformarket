import {useMaterial} from './Materials';

/** Decorative China architecture; never presented as the supplied campus. */
export const Pagoda=()=>{
  const m=useMaterial();
  return <svg viewBox="0 0 300 400" width="100%" height="100%" fill="none">{m.defs}
    <ellipse cx="150" cy="377" rx="115" ry="12" fill="#081D3A" opacity=".08"/>
    <path d="M76 199H225V357H76Z" fill={m.ivory}/><path d="M197 199H225V357H197Z" fill="#D7C6B5"/>
    <path d="M101 110H199V246H101Z" fill={m.peach}/><path d="M175 110H199V246H175Z" fill="#C5AC9B"/>
    <path d="M123 52H178V148H123Z" fill={m.ivory}/>
    {[90,178,271].map((y,i)=><g key={y}><path d={`M${50-i*13} ${y}Q150 ${y+23} ${250+i*13} ${y}L${222-i*8} ${y-32}Q150 ${y-12} ${78+i*8} ${y-32}Z`} fill={m.red}/><path d={`M${50-i*13} ${y}Q150 ${y+23} ${250+i*13} ${y}`} stroke="#E6AC3D" strokeWidth="5"/></g>)}
    <path d="M127 356V301Q150 267 173 301V356" fill={m.navy}/>
    <path d="M116 197H139V231H116ZM159 197H182V231H159ZM132 125H149V155H132ZM158 125H173V155H158Z" fill={m.navy}/>
    <path d="M150 52V17M143 31H157" stroke="#A77936" strokeWidth="3"/>
    <path d="M60 357H240V371H60ZM48 371H252V384H48Z" fill={m.ivory} stroke="#C8BCA9"/>
  </svg>;
};
