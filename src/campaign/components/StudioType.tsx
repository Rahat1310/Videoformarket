import type {CSSProperties,ReactNode} from 'react';
import {Interactive,interpolate,useCurrentFrame} from 'remotion';
import {clamp,out,progress} from '../styles/motion';
import {fonts} from '../styles/typography';
import {colors as c} from '../styles/colors';
import {GlyphReveal} from './GlyphReveal';

type TypeProps={children:ReactNode;x:number;y:number;size:number;width?:number;start?:number;color?:string;plate?:boolean;tilt?:number;weight?:number;lineHeight?:number;style?:CSSProperties};
export const StudioType=({children,x,y,size,width=920,start=0,color=c.navy,plate=false,tilt=0,weight=800,lineHeight=1.12,style}:TypeProps)=>{
  const frame=useCurrentFrame();
  const p=progress(frame,start,start+18);
  const sweep=interpolate(frame,[start+22,start+54],[-120,150],clamp);
  return <Interactive.Div name="Dimensional studio typography" style={{position:'absolute',left:x,top:y,width,fontFamily:fonts.headline,fontSize:size,fontWeight:weight,letterSpacing:-size*.035,lineHeight,color:plate?'#FFFFFF':color,
    translate:`0px ${(1-p)*54}px`,opacity:interpolate(frame,[start,start+5],[0,1],clamp),
    transform:`perspective(1200px) rotateX(${(1-p)*38}deg) rotateY(${(1-p)*-13}deg) rotateZ(${tilt}deg)`,transformOrigin:'left bottom',
    textShadow:plate?'0 1px 0 #C43C32,0 2px 0 #B22B2B,0 3px 0 #A8212A,0 8px 13px #87182E45':`0 1px 0 ${color===c.ivory?'#E0CFB7':'#FFFFFF'},0 2px 0 ${color===c.ivory?'#AD9C88':'#081D3A18'},0 3px 0 ${color===c.ivory?'#8F8579':'#081D3A15'},0 12px 16px #081D3A12`,
    ...(plate?{background:'linear-gradient(115deg,#F4674C 0%,#EC3336 42%,#D91C3A 100%)',padding:'17px 28px 22px',boxSizing:'border-box',borderRadius:'26px 66px 28px 16px',border:'1.5px solid #FFFFFF80',boxShadow:'0 2px 0 #CB352F,0 5px 0 #B4272D,0 8px 0 #991E30,0 24px 35px #081D3A23,inset 0 2px 0 #FFFFFF55',overflow:'hidden'}:{}),...style,
  }}>{plate&&<><div style={{position:'absolute',width:'77%',height:'250%',border:'1.5px solid #FFFFFF22',borderRadius:'50%',right:'-35%',top:'-130%',transform:`rotate(${frame*.07}deg)`,pointerEvents:'none'}}/><div style={{position:'absolute',inset:0,background:'linear-gradient(110deg,transparent 25%,#FFFFFF24 47%,transparent 69%)',transform:`translateX(${sweep}%)`,pointerEvents:'none'}}/></>}<span style={{position:'relative'}}><GlyphReveal start={start+1}>{children}</GlyphReveal></span></Interactive.Div>;
};

export const FloatingSurface=({children,x,y,width,height,start=0,tint=c.peach,tilt=-3,style}: {children:ReactNode;x:number;y:number;width:number;height:number;start?:number;tint?:string;tilt?:number;style?:CSSProperties})=>{
  const frame=useCurrentFrame();
  const p=progress(frame,start,start+20);
  return <Interactive.Div name="Floating illustrated surface" style={{position:'absolute',left:x,top:y,width,height,boxSizing:'border-box',background:`linear-gradient(145deg,#FFFFFF 0%,${tint} 100%)`,border:'2px solid #FFFFFF',borderRadius:'24px 64px 28px 18px',boxShadow:'0 3px 0 #E3D4C7,0 7px 0 #D7C9BD,0 30px 38px #081D3A1C,inset 0 1px 0 #FFFFFF',transform:`perspective(1400px) rotateX(${(1-p)*18+4}deg) rotateY(${(1-p)*-12-3}deg) rotateZ(${tilt}deg)`,translate:`0px ${(1-p)*72+Math.sin(frame/38)*2}px`,opacity:interpolate(frame,[start,start+6],[0,1],clamp),...style}}>{children}</Interactive.Div>;
};

export const CaptionLabel=({children,y,x=88,dark=false}: {children:ReactNode;y:number;x?:number;dark?:boolean})=><div style={{position:'absolute',left:x,top:y,fontFamily:fonts.body,fontSize:25,letterSpacing:3.3,fontWeight:600,color:dark?'#B3C1CF':c.inkSoft}}>{children}</div>;
export const SceneFooter=({dark=false}: {dark?:boolean})=><div style={{position:'absolute',left:88,top:1770,fontFamily:fonts.body,fontSize:22,letterSpacing:3,fontWeight:500,color:dark?'#A4B2C2':'#64717D',opacity:.72}}>STUDY ABROAD CONSULTANT</div>;

export const RevealWindow=({children,kind='paper'}:{children:ReactNode;kind?:'paper'|'window'|'ink'|'shutter'|'ruler'})=>{
  const frame=useCurrentFrame();
  const p=interpolate(frame,[0,14],[0,1],{...clamp,easing:out});
  const clip=kind==='window'?`inset(${(1-p)*48}% ${(1-p)*42}% round ${(1-p)*32}px)`:
    kind==='ink'?`polygon(0 0,${p*150}% 0,${p*150-50}% 100%,0 100%)`:
    kind==='shutter'?`circle(${p*135}% at 52% 54%)`:
    kind==='ruler'?`inset(${(1-p)*49.9}% 0)`:`inset(0 0 ${(1-p)*100}% 0)`;
  return <div style={{position:'absolute',inset:0,clipPath:clip,overflow:'hidden',fontFamily:fonts.headline}}>{children}</div>;
};
