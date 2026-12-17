import {useId} from 'react';

/** Fixed light direction, local IDs and opaque matte surfaces for SVG artwork. */
export const useMaterial=()=>{
  const id=useId().replace(/:/g,'');
  const definitions=[
    ['ivory','#FFFFFF','#F2EEE5'],['navy','#34516C','#081D3A'],
    ['red','#FF7862','#DC1E35'],['blue','#D1E4E7','#87A7B5'],
    ['gold','#FFE4A1','#D39A31'],['peach','#FFF4E9','#EDC8B7'],
  ];
  return {
    defs:<defs>{definitions.map(([name,a,b])=><linearGradient key={name} id={`${id}-${name}`} x1="0" y1="0" x2=".9" y2="1" gradientUnits="objectBoundingBox"><stop stopColor={a}/><stop offset="1" stopColor={b}/></linearGradient>)}</defs>,
    ivory:`url(#${id}-ivory)`,navy:`url(#${id}-navy)`,red:`url(#${id}-red)`,blue:`url(#${id}-blue)`,gold:`url(#${id}-gold)`,peach:`url(#${id}-peach)`,
  };
};
