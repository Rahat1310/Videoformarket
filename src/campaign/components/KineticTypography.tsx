import type {CSSProperties, ReactNode} from 'react';
import {Easing, Interactive, interpolate, useCurrentFrame} from 'remotion';
import {fonts} from '../styles/typography';
import {GlyphReveal} from './GlyphReveal';

const KineticInner = ({children,style,revealStart=0,revealEnd=12}: {children:ReactNode;style:CSSProperties;revealStart?:number;revealEnd?:number}) => {
  const frame = useCurrentFrame();
  return <div style={{position:'absolute',fontFamily:fonts.headline,...style,overflow:'hidden'}}>
    <div style={{
      translate:interpolate(frame,[revealStart,revealEnd],['0px 110%','0px 0%'],{easing:Easing.bezier(.16,1,.3,1),extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      rotate:interpolate(frame,[revealStart,revealEnd],['3deg','0deg'],{easing:Easing.bezier(.16,1,.3,1),extrapolateLeft:'clamp',extrapolateRight:'clamp'}),
      transformOrigin:'left bottom',
      transform:`perspective(1500px) rotateX(${interpolate(frame,[revealStart,revealEnd],[44,0],{easing:Easing.bezier(.16,1,.3,1),extrapolateLeft:'clamp',extrapolateRight:'clamp'})}deg)`,
      filter:`blur(${interpolate(frame,[revealStart,revealEnd],[5,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})}px)`,
      textShadow:'0 2px 0 #081D3A0A, 0 10px 16px #081D3A09',
    }}><GlyphReveal start={revealStart} duration={Math.max(7,revealEnd-revealStart-5)}>{children}</GlyphReveal></div>
  </div>;
};
export const KineticTypography = Interactive.create({Component:KineticInner,layout:'none',schema:{...Interactive.textSchema,...Interactive.childrenSchema,revealStart:{type:'number',default:0,description:'Reveal start frame',hiddenFromList:false},revealEnd:{type:'number',default:12,description:'Reveal end frame',hiddenFromList:false}}});
