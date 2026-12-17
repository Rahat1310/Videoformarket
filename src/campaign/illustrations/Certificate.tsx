import {colors as c} from '../styles/colors';

export const Certificate = () => <svg viewBox="0 0 660 470" width="100%" height="100%" fill="none">
  <defs><filter id="certificate-shadow" x="-30%" y="-30%" width="170%" height="180%"><feDropShadow dx="6" dy="21" stdDeviation="14" floodColor={c.navy} floodOpacity=".12"/></filter></defs>
  <g filter="url(#certificate-shadow)">
    <path d="M28 30H620V433H28Z" fill="#FFFDF8"/>
    <path d="M43 45H605V417H43Z" stroke="#B9B8A8"/>
    <path d="M55 57H593V405H55Z" stroke={c.navy} strokeWidth="1.5"/>
    <path d="M55 105V57H104M544 57H593V105M55 357V405H104M544 405H593V357" stroke={c.gold} strokeWidth="4"/>
    <path d="M280 85L325 66L370 85L325 104Z" fill={c.navy}/>
    <path d="M297 94V113Q325 132 353 113V94M370 85V122" stroke={c.navy} strokeWidth="3"/>
    <text x="324" y="164" textAnchor="middle" fill={c.navy} fontFamily="Inter" fontSize="17" letterSpacing="4">SECONDARY SCHOOL CERTIFICATE</text>
    <text x="324" y="242" textAnchor="middle" fill={c.navy} fontFamily="Plus Jakarta Sans" fontSize="72" fontWeight="800" letterSpacing="-3">SSC</text>
    <path d="M180 276H469M213 291H436" stroke="#C1C9C8" strokeWidth="3"/>
    <path d="M113 360H235M420 360H542" stroke={c.navy} strokeWidth="1.5"/>
    <path d="M139 347C165 315 140 361 164 342C181 328 169 353 189 343L218 340M440 343C465 323 440 356 466 343C482 334 482 352 509 336" stroke={c.navy} strokeWidth="2"/>
    <circle cx="325" cy="348" r="31" fill="#EFE3C4" stroke={c.gold} strokeWidth="2"/>
    <circle cx="325" cy="348" r="23" stroke={c.gold}/>
    <path d="M312 347L322 357L338 338" stroke={c.gold} strokeWidth="4"/>
    <path d="M311 378L305 407L324 397L338 409L339 377" fill={c.red}/>
  </g>
</svg>;
