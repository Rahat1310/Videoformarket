import {Children,cloneElement,isValidElement} from 'react';
import type {ReactNode,ReactElement} from 'react';
import {interpolate,useCurrentFrame} from 'remotion';
import {clamp,out} from '../styles/motion';

/** English glyph choreography. Bengali phrases remain intact if used later. */
export const GlyphReveal=({children,start=0,duration=13}:{children:ReactNode;start?:number;duration?:number})=>{
  const frame=useCurrentFrame();let index=0;
  const visit=(node:ReactNode):ReactNode=>Children.map(node,child=>{
    if(typeof child==='string'||typeof child==='number'){
      return String(child).split(/(\s+)/).map((word,w)=>{
        if(/^\s+$/.test(word))return word;
        const glyphs=/[\u0980-\u09FF]/.test(word)?[word]:Array.from(word);
        return <span key={w} style={{display:'inline-block',whiteSpace:'nowrap',perspective:900}}>{glyphs.map((glyph,i)=>{
          const n=index++,delay=Math.min(n*.75,9);
          const p=interpolate(frame,[start+delay,start+delay+duration],[0,1],{...clamp,easing:out});
          return <span key={i} style={{display:'inline-block',transformOrigin:'50% 85%',transform:`translate3d(${(1-p)*-10}px,${(1-p)*.74}em,${(1-p)*100}px) rotateX(${(1-p)*78}deg) rotateY(${(1-p)*-12}deg) rotateZ(${(1-p)*-5}deg)`,opacity:interpolate(frame,[start+delay,start+delay+5],[0,1],clamp),filter:`blur(${(1-p)*4}px)`,clipPath:`inset(${(1-p)*100}% -30% -30% -30%)`}}>{glyph}</span>;
        })}</span>;
      });
    }
    if(isValidElement(child)){
      const el=child as ReactElement<{children?:ReactNode}>;
      return el.type==='br'?el:cloneElement(el,{},visit(el.props.children));
    }
    return child;
  });
  return <>{visit(children)}</>;
};
